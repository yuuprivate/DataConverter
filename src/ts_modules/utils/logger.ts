import fs, { existsSync } from "fs";
import { dirname ,join} from "path";

/**
 * @param filePath -ログファイルのパス
 * @param text -追加する文字列
 */

export function writeLog(text: string): void{
    const now = new Date();

    const yyyy = now.getFullYear();
    const mm = String(now.getMonth() + 1).padStart(2, "0");
    const dd = String(now.getDate()).padStart(2, "0");
    const hh = String(now.getHours()).padStart(2, "0");
    const min = String(now.getMinutes()).padStart(2, "0");
    const ss = String(now.getSeconds()).padStart(2, "0");

    const timestamp = `${yyyy}-${mm}-${dd} ${hh}:${min}:${ss}`;

    //ファイル名、パス
    const fileName = `${yyyy}${mm}${dd}`;
    const filePath = join(__dirname, "../log", `../log/${fileName}.txt`);

    //ディレクトリが無ければ作成
    const dir = dirname(filePath);
    if(!existsSync(dir)){
        fs.mkdirSync(dir,{recursive: true});
    }

    //末尾に追記
    fs.appendFileSync(filePath, `${timestamp} ${text}\n`, {encoding: "utf8",});
}