// src/components/seance/SelectedSeatsPanel/index.tsx
'use client';

import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/store';
import { Button } from '@/components/ui/Button';
import { removeSeat } from '@/store/slices/seatSelectionSlice';
import { X } from 'lucide-react';

interface Props {
  seanceId: string;
}

export function SelectedSeatsPanel({ seanceId }: Props) {
  const dispatch = useDispatch();
  const selectedSeats = useSelector((state: RootState) => state.seatSelection.selectedSeats);
  const totalPrice = useSelector((state: RootState) => state.seatSelection.totalPrice);
  const categories = useSelector((state: RootState) => state.toolProperties.categories);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('tr-TR', {
      style: 'currency',
      currency: 'TRY'
    }).format(price);
  };

  const handleRemoveSeat = (seatId: string) => {
    dispatch(removeSeat(seatId));
  };

  const handleProceed = () => {
    // Burası ödeme sayfasına yönlendirme için
    console.log('Selected seats:', selectedSeats);
  };

  return (
    <div className="w-80 bg-white p-4 rounded-lg shadow-lg fixed z-10 top-40 right-5">
      <h2 className="text-lg font-semibold mb-4">Seçili Koltuklar</h2>

      {selectedSeats.length > 0 ? (
        <div className="space-y-4">
          <ul className="space-y-2">
            {selectedSeats.map((seat) => {
              const category = categories.find(c => c.id === seat.categoryId);
              return (
                <li key={seat.id} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span>
                      Koltuk {seat.label}
                      {category && (
                        <span className="text-sm text-gray-500 ml-1">
                          ({category.name})
                        </span>
                      )}
                    </span>
                    <button
                      onClick={() => handleRemoveSeat(seat.id)}
                      className="text-red-500 hover:text-red-700"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                  <span className="font-medium">{formatPrice(seat.price)}</span>
                </li>
              );
            })}
          </ul>

          <div className="border-t pt-4">
            <div className="flex justify-between items-center font-semibold">
              <span>Toplam</span>
              <span>{formatPrice(totalPrice)}</span>
            </div>
          </div>

          <Button
            className="w-full"
            onClick={handleProceed}
          >
            Ödemeye Geç
          </Button>
        </div>
      ) : (
        <p className="text-gray-500 text-center">Henüz koltuk seçilmedi</p>
      )}
    </div>
  );
}