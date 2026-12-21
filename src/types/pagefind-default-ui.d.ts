declare module '@pagefind/default-ui' {
  interface PagefindUIOptions {
    element: string;
    showSubResults?: boolean;
    resetStyles?: boolean;
  }

  export class PagefindUI {
    constructor(options: PagefindUIOptions);
  }
}
