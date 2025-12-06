import fs from "fs";
import path from "path";
import { parse } from "csv-parse/sync";
import { writeLog } from "../utils/logger";
import chardet from "chardet";

export const readCsv = {
  readCsvContents: async function (file: string): Promise<string[][]> {

    // ファイルに拡張子を付与
    file = `${file}.csv`;

    // ファイルパス取得
    const filePath = path.resolve(__dirname, "../../../inputs", file);

    try {
      // 1-1-1.文字コード判定用に読込
      const buffer = fs.readFileSync(filePath);

      // 1-1-2.文字コード判定
      const encoding = chardet.detect(buffer);

      // UTF-8以外ならスキップ
      if(!encoding || encoding.toUpperCase() != "UTF-8"){
        writeLog(`CSV読込スキップ（UTF-8以外）: ${filePath} (${encoding})`);
        throw new Error(`文字コードがUTF-8ではありません: ${encoding}`);
      }

      writeLog(`読込ファイルパス : ${filePath}   ...OK`);

      // 1-2.インプット用CSVファイル(移行したいデータ)をUTF-8で読込
      const inputCsv = fs.readFileSync(filePath, "utf-8");


      // 1-3.CSVファイルを配列に格納。今後inputDataとして扱う(プログラム内で扱いやすい形にする為)
      const inputData: string[][] = parse(inputCsv, {
        skip_empty_lines: true, //空列はスキップ
      });

      // 1-4.inputDataを返す
      return inputData;

    } catch (err: any) {
      writeLog(`CSV読込エラー: ${err.message}   ...NG`);
      return [];
    }
  },
};
