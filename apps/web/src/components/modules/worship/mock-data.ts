export type MockSong = {
  id: string;
  title: string;
  key: string;
  bpm: number;
};

export const mockSetlist = {
  id: "setlist-1",
  title: "주일 2부 예배",
  serviceDate: "2026-06-08",
  status: "draft",
  songs: [
    { id: "1", title: "주님의 집으로", key: "G", bpm: 72 },
    { id: "2", title: "은혜", key: "D", bpm: 68 },
    { id: "3", title: "온 땅에 전파하리", key: "A", bpm: 128 },
  ] satisfies MockSong[],
};
