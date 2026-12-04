import React, { useMemo, useState } from 'react';
import { CheckCircle2, Coins, HelpCircle, RotateCcw, Search } from 'lucide-react';
import { WORD_SEARCH_PUZZLES } from '../../data/arenaQuestions';
import {
  buildWordSearchGrid,
  extractLineCells,
  WORD_SEARCH_COINS,
  WORD_SEARCH_HINT_COST,
} from '../../utils/gameLogic';
import { Suara } from '../../utils/soundEngine';

interface CariKataProps {
  onEarnCoins: (coins: number, reason: string, isCorrect?: boolean) => void;
}

const GRID_SIZE = 10;
const WORD_FOUND_COINS = 2;

export const CariKata: React.FC<CariKataProps> = ({ onEarnCoins }) => {
  const [puzzleId, setPuzzleId] = useState(WORD_SEARCH_PUZZLES[0].id);
  const [seed, setSeed] = useState(1);
  const [startCell, setStartCell] = useState<{ row: number; col: number } | null>(null);
  const [hoverCell, setHoverCell] = useState<{ row: number; col: number } | null>(null);
  const [foundWords, setFoundWords] = useState<string[]>([]);
  const [hintWord, setHintWord] = useState<string | null>(null);
  const [usedHint, setUsedHint] = useState(false);
  const [feedback, setFeedback] = useState<string>(
    'Klik huruf awal kata, lalu klik huruf akhirnya (mendatar, menurun, atau miring)!'
  );

  const puzzle =
    WORD_SEARCH_PUZZLES.find((p) => p.id === puzzleId) ?? WORD_SEARCH_PUZZLES[0];

  const generated = useMemo(() => {
    const raw = buildWordSearchGrid(
      puzzle.words.map((w) => w.word),
      GRID_SIZE
    );
    const placements = raw.placements.map((pl) => {
      const cells = Array.from({ length: pl.word.length }, (_, k) => ({
        row: pl.row + pl.dr * k,
        col: pl.col + pl.dc * k,
      }));
      const meta = puzzle.words.find(
        (w) => w.word.toUpperCase() === pl.word.toUpperCase()
      );
      return {
        ...pl,
        cells,
        clue: meta?.clue ?? '',
      };
    });
    return { grid: raw.grid, placements };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [puzzle, seed]);

  const previewCells = useMemo(() => {
    if (!startCell) return [];
    const end = hoverCell ?? startCell;
    return extractLineCells(startCell, end) ?? [startCell];
  }, [startCell, hoverCell]);

  const foundCellSet = useMemo(() => {
    const set = new Set<string>();
    for (const p of generated.placements) {
      if (foundWords.includes(p.word)) {
        p.cells.forEach(({ row, col }) => set.add(`${row}-${col}`));
      }
    }
    return set;
  }, [generated, foundWords]);

  const previewSet = useMemo(() => {
    const set = new Set<string>();
    previewCells.forEach(({ row, col }) => set.add(`${row}-${col}`));
    return set;
  }, [previewCells]);

  const resetPuzzle = (nextId?: string) => {
    if (nextId) setPuzzleId(nextId);
    setSeed((s) => s + 1);
    setStartCell(null);
    setHoverCell(null);
    setFoundWords([]);
    setHintWord(null);
    setUsedHint(false);
    setFeedback(
      'Klik huruf awal kata, lalu klik huruf akhirnya (mendatar, menurun, atau miring)!'
    );
  };

  const handleCellClick = (row: number, col: number) => {
    if (!startCell) {
      setStartCell({ row, col });
      setHoverCell({ row, col });
      setFeedback('Bagus! Sekarang klik huruf terakhir dari kata tersebut.');
      return;
    }

    if (startCell.row === row && startCell.col === col) {
      setStartCell(null);
      setHoverCell(null);
      return;
    }

    const line = extractLineCells(startCell, { row, col });
    if (!line || line.length < 2) {
      Suara.playFeedback('wrong');
      setFeedback(
        'Garis pilihan harus lurus (mendatar, tegak, atau diagonal 45°). Coba lagi!'
      );
      setStartCell(null);
      setHoverCell(null);
      return;
    }

    const forward = line.map((c) => generated.grid[c.row][c.col]).join('');
    const backward = [...forward].reverse().join('');
    const matchedPlacement = generated.placements.find(
      (pl) =>
        !foundWords.includes(pl.word) &&
        (pl.word === forward || pl.word === backward)
    );

    if (matchedPlacement) {
      const matched = matchedPlacement.word;
      const nextFound = [...foundWords, matched];
      setFoundWords(nextFound);
      setStartCell(null);
      setHoverCell(null);
      setHintWord(null);
      Suara.playFeedback('correct');
      onEarnCoins(
        WORD_FOUND_COINS,
        `Kata "${matched}" Ditemukan (+${WORD_FOUND_COINS} Koin)`,
        true
      );

      if (nextFound.length === generated.placements.length) {
        const finishBonus = Math.max(
          2,
          WORD_SEARCH_COINS - (usedHint ? WORD_SEARCH_HINT_COST : 0)
        );
        Suara.playFeedback('win');
        onEarnCoins(finishBonus, `Bonus Selesai Cari Kata (+${finishBonus} Koin)`);
        setFeedback(
          `Luar biasa! Semua kata ditemukan (+${finishBonus} Koin bonus${
            usedHint ? ' — pakai petunjuk' : ' tanpa petunjuk'
          })!`
        );
      } else {
        setFeedback(`Hebat! Kata "${matched}" ditemukan (+${WORD_FOUND_COINS} Koin)!`);
      }
    } else {
      Suara.playFeedback('wrong');
      setFeedback('Belum cocok dengan daftar kata petunjuk. Coba pilih huruf lagi!');
      setStartCell(null);
      setHoverCell(null);
    }
  };

  const handleHint = () => {
    const remaining = generated.placements.find(
      (p) => !foundWords.includes(p.word)
    );
    if (!remaining) return;
    setHintWord(remaining.word);
    setUsedHint(true);
    const firstCell = remaining.cells[0];
    setFeedback(
      `Petunjuk (bonus akhir berkurang ${WORD_SEARCH_HINT_COST} koin): Kata "${remaining.word}" dimulai dari baris ${firstCell.row + 1}, kolom ${firstCell.col + 1}!`
    );
  };

  const hintCellKey = useMemo(() => {
    if (!hintWord) return null;
    const pl = generated.placements.find((p) => p.word === hintWord);
    if (!pl || !pl.cells[0]) return null;
    return `${pl.cells[0].row}-${pl.cells[0].col}`;
  }, [hintWord, generated]);

  const allDone =
    generated.placements.length > 0 &&
    foundWords.length === generated.placements.length;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {WORD_SEARCH_PUZZLES.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => resetPuzzle(p.id)}
              className={`px-3.5 py-2 rounded-xl text-sm font-bold border transition cursor-pointer ${
                p.id === puzzle.id
                  ? 'bg-[#152440] border-[#152440] text-white'
                  : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
              }`}
            >
              {p.title}
            </button>
          ))}
        </div>

        <div className="font-mono text-xs font-extrabold px-3 py-1.5 rounded-xl bg-amber-100 border border-amber-300 text-amber-950 tabular-nums">
          Ditemukan: {foundWords.length}/{generated.placements.length}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-xs space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs sm:text-sm font-bold text-slate-600 flex items-center gap-1.5">
              <Search className="w-4 h-4 text-amber-600 shrink-0" />
              {feedback}
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={allDone}
                onClick={handleHint}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl border border-amber-300 bg-amber-50 hover:bg-amber-100 text-amber-950 text-xs font-bold cursor-pointer disabled:opacity-40"
              >
                <HelpCircle className="w-3.5 h-3.5" />
                Petunjuk Huruf Awal
              </button>
              <button
                type="button"
                onClick={() => resetPuzzle()}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl border border-slate-300 bg-[#FAF8F2] hover:bg-slate-100 text-xs font-bold text-[#152440] cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Acak Papan
              </button>
            </div>
          </div>

          <div className="overflow-x-auto pb-1">
            <div
              className="grid gap-1.5 mx-auto w-fit"
              style={{
                gridTemplateColumns: `repeat(${GRID_SIZE}, minmax(34px, 44px))`,
              }}
              onMouseLeave={() => {
                if (startCell) setHoverCell(startCell);
              }}
            >
              {generated.grid.map((row, r) =>
                row.map((letter, c) => {
                  const key = `${r}-${c}`;
                  const isStart = startCell?.row === r && startCell?.col === c;
                  const isPreview = previewSet.has(key);
                  const isFound = foundCellSet.has(key);
                  const isHint = hintCellKey === key && !isFound;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => handleCellClick(r, c)}
                      onMouseEnter={() => {
                        if (startCell) setHoverCell({ row: r, col: c });
                      }}
                      className={`h-9 sm:h-11 rounded-lg font-mono font-extrabold text-sm sm:text-base transition cursor-pointer flex items-center justify-center border select-none ${
                        isStart
                          ? 'bg-[#152440] border-[#152440] text-amber-300 scale-105 shadow-sm'
                          : isPreview
                          ? 'bg-amber-300 border-amber-500 text-amber-950'
                          : isFound
                          ? 'bg-emerald-500 border-emerald-600 text-white'
                          : isHint
                          ? 'bg-amber-100 border-amber-500 text-amber-950 ring-2 ring-amber-400'
                          : 'bg-[#FAF8F2] border-slate-200 hover:bg-amber-50 text-[#152440]'
                      }`}
                    >
                      {letter}
                    </button>
                  );
                })
              )}
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-5 space-y-3 shadow-xs">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-lg font-extrabold text-[#152440]">
              Daftar Kata &amp; Petunjuk
            </h3>
            <span className="inline-flex items-center gap-1 text-xs font-extrabold text-amber-700">
              <Coins className="w-4 h-4 text-amber-500" />
              +{WORD_FOUND_COINS} / Kata
            </span>
          </div>

          <div className="space-y-2.5">
            {generated.placements.map((item) => {
              const found = foundWords.includes(item.word);
              return (
                <div
                  key={item.word}
                  className={`p-3 rounded-xl border transition ${
                    found
                      ? 'bg-emerald-50 border-emerald-300'
                      : 'bg-[#FAF8F2] border-slate-200'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`font-mono font-extrabold text-sm tracking-wide ${
                        found
                          ? 'line-through text-emerald-800'
                          : 'text-[#152440]'
                      }`}
                    >
                      {found
                        ? item.word
                        : `${item.word[0]}${' _'.repeat(item.word.length - 1)} (${item.word.length} huruf)`}
                    </span>
                    {found && (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    )}
                  </div>
                  <p className="text-xs text-slate-600 mt-1">{item.clue}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
