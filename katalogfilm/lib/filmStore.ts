
export type Film = {
  id: number;
  judul: string;
  genre: string;
  tahun: number;
  sinopsis: string;
};

const dataAwal: Film[] = [
  {
    id: 1,
    judul: "Interstellar",
    genre: "Sci-Fi",
    tahun: 2014,
    sinopsis: "Perjalanan menjelajahi ruang dan waktu demi menyelamatkan umat manusia.",
  },
  {
    id: 2,
    judul: "Inception",
    genre: "Action",
    tahun: 2010,
    sinopsis: "Misi memasuki mimpi untuk menanamkan sebuah ide.",
  },
  {
    id: 3,
    judul: "The Lion King",
    genre: "Animation",
    tahun: 2019,
    sinopsis: "Kisah perjalanan seekor singa menemukan jati dirinya.",
  },
];

const globalForFilms = globalThis as typeof globalThis & {
  filmStore?: Film[];
};

export const filmStore = globalForFilms.filmStore ?? dataAwal;

globalForFilms.filmStore = filmStore;
