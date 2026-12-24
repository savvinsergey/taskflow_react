
    export type RemoteKeys = 'projects/App';
    type PackageType<T> = T extends 'projects/App' ? typeof import('projects/App') :any;