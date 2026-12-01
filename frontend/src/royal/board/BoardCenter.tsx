import { RoyalCard } from '@/royal/RoyalCard'
import { formatChipCount } from '@/utils/cards'

type BoardCenterProps = {
  variant: string
  communityCards: string[]
  pot: number
  waiting: boolean
}

const STREET_SLOTS = [
  { label: 'Flop', span: 3 },
  { label: 'Turn', span: 1 },
  { label: 'River', span: 1 },
]

export function BoardCenter({ variant, communityCards, pot, waiting }: BoardCenterProps) {
  const hasBoard = variant !== 'FIVE_CARD_DRAW' && variant !== 'RAZZ'
  let cardIndex = 0

  return (
    <div className="royal-board" aria-label="Table center">
      <div className={`table-pot-chip royal-pot${pot > 0 ? ' has-chips' : ''}`} aria-label={`Pot ${pot}`}>
        <span className="royal-pot__stack" aria-hidden>
          <svg viewBox="0 0 32 28" width="24" height="21" fill="none" shapeRendering="geometricPrecision">
            {/* Bottom clay chip (emerald) */}
            <ellipse cx="14" cy="22" rx="11" ry="4.5" fill="#064e3b" stroke="#022c22" strokeWidth="0.9" />
            <ellipse cx="14" cy="19.5" rx="11" ry="4.5" fill="#10b981" stroke="#065f46" strokeWidth="0.8" />
            <ellipse cx="14" cy="19.5" rx="10.2" ry="3.9" stroke="#ecfdf5" strokeWidth="1.2" strokeDasharray="3 3.5" />
            <ellipse cx="14" cy="19.5" rx="6" ry="2.2" fill="#065f46" stroke="#fde68a" strokeWidth="0.7" />
            {/* Middle clay chip (crimson) */}
            <ellipse cx="17" cy="15.5" rx="11" ry="4.5" fill="#7f1d1d" stroke="#450a0a" strokeWidth="0.9" />
            <ellipse cx="17" cy="13" rx="11" ry="4.5" fill="#dc2626" stroke="#991b1b" strokeWidth="0.8" />
            <ellipse cx="17" cy="13" rx="10.2" ry="3.9" stroke="#fef2f2" strokeWidth="1.2" strokeDasharray="3 3.5" />
            <ellipse cx="17" cy="13" rx="6" ry="2.2" fill="#991b1b" stroke="#fde68a" strokeWidth="0.7" />
            {/* Top clay chip (gold/ivory) */}
            <ellipse cx="15" cy="9" rx="11" ry="4.5" fill="#92400e" stroke="#451a03" strokeWidth="0.9" />
            <ellipse cx="15" cy="6.5" rx="11" ry="4.5" fill="#f59e0b" stroke="#b45309" strokeWidth="0.8" />
            <ellipse cx="15" cy="6.5" rx="10.2" ry="3.9" stroke="#fffbeb" strokeWidth="1.2" strokeDasharray="3 3.5" />
            <ellipse cx="15" cy="6.5" rx="6" ry="2.2" fill="#fffbeb" stroke="#b45309" strokeWidth="0.7" />
          </svg>
        </span>
        <span className="royal-pot__label">POT</span>
        <span className="royal-pot__amount">{formatChipCount(pot)}</span>
      </div>

      {hasBoard ? (
        <div className="table-center-felt royal-board__streets">
          {STREET_SLOTS.map((slot) => {
            const cards = Array.from({ length: slot.span }, () => communityCards[cardIndex++])
            const dealt = cards.some(Boolean)
            return (
              <div key={slot.label} className="deck-pod">
                <div className="deck-pod-stack royal-board__cards">
                  {cards.map((code, index) =>
                    code ? (
                      <RoyalCard key={`${code}-${index}`} code={code} className="royal-board__card" />
                    ) : (
                      <div key={`empty-${index}`} className="deck-finish royal-board__slot" aria-hidden />
                    ),
                  )}
                </div>
                <span className={`deck-pod-label${dealt || waiting ? ' on' : ''}`}>{slot.label}</span>
              </div>
            )
          })}
        </div>
      ) : null}
    </div>
  )
}
