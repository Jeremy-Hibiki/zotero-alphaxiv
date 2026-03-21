declare type ZToolkit = InstanceType<typeof import('../src/utils/ztoolkit').MyToolkit>;

declare const _globalThis: {
  [key: string]: any;
  Zotero: _ZoteroTypes.Zotero;
  ztoolkit: ZToolkit;
  addon: typeof addon;
};

declare const ztoolkit: ZToolkit;

declare const rootURI: string;

declare const addon: import('../src/addon').default;

declare const __env__: 'production' | 'development';
