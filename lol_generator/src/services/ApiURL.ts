/** Number of available gifs: lol0.gif ... lol(N-1).gif */
export const LOL_GIF_COUNT = 7 as const

/** Safe, two-part jokes only. */
export const JOKE_API_URL =
  'https://v2.jokeapi.dev/joke/Any?blacklistFlags=nsfw,religious,political,racist,sexist,explicit&type=twopart' as const