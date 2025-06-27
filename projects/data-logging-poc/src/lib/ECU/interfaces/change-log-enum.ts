export interface ChangeLogEnum {
  id: string;
  revision: string;
  layerName: string;
  layerId: string;
  changelogSnapshotIds: Array<string>;
  operation: string;
  commitMetaData: {
    author: string;
    commitTime: string;
  };
  comment: string;
}
