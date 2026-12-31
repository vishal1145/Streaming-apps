export interface MediaStore {
  saveFile(filePath: string, contents: Buffer | string): Promise<void>;
  publishFile(filePath: string): Promise<void>;
  publishFolder(folderPath: string): Promise<number>;
  removeWorkingCopy(folderPath: string): Promise<void>;
  removeFile(filePath: string): Promise<void>;
  removeFolder(folderPath: string): Promise<void>;
  removeOtherFolders(folderPath: string, namesToKeep: readonly string[]): Promise<void>;
}
