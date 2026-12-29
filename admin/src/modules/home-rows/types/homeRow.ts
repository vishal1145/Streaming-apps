export type HomeRow = Readonly<{
  id: string;
  name: string;
  isVisible: boolean;
  isFeatured: boolean;
  titleIds: readonly string[];
}>;
