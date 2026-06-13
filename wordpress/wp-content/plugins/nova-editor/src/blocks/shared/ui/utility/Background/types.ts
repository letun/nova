export type BackgroundName =
  | 'white'
  | 'blue'
  | 'red'
  | 'green'
  | 'yellow'
  | 'gray';

export interface BackgroundOption {
  name: string;
  color: string;
  value: BackgroundName;
}
