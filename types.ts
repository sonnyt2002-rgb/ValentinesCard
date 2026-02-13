export enum GameState {
  Title,
  Card,
  Start,
  Playing,
  GameOver,
  Congratulations,
}

export interface Position {
  x: number;
  y: number;
}