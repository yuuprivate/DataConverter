/**
 * 1列・複数列参照どちらも対応する変換関数
 * @param dbColumn - SMILE V側のカラム名
 * @param value - 現在の列の値
 * @param row - その行の全データ（複数列を参照した変換で利用）
 */
export function transformValue(
    dbColumn: string, // インプットしたデータのうち、データ変換が必要なヘッダー
    value: string, // データ1レコード
    row?: string[]
):string{
    switch(dbColumn){
        case "伝票日付":
            value = value.toString().replaceAll("/","");
            return value;
        
        case "明細区分":
            return '0';
        
        case "買掛区分":
            return '0';
        
        case "個数単位":
            return creditConverter(value);
                
        case "数量単位":
            return creditConverter(value);

        case "課税区分":
            return '1'

        case "消費税率":
            return '10';

        case "伝票消費税計算区分":
            return '0';

        case "明細消費税計算区分":
            return '0';

        case "伝票内消費税手入力区分":
            return '0';

        case "明細内消費税手入力区分":
            return '0';
        /**
         *         
        case "任意のデータ変換したいカラム(SMILE V側の名前を書く)":
            //変換ロジック
            return value; ←これをコピペしていって、変換したいレコードを作っていく
            */

        default:
            return value;
    }
}

//個数単位の辞書
const unitMap: Record<string, string> = {
    a: "個",
    b: "本",
    c: "枚",
    d: "組",
    e: "巻",
    f: "台",
    g: "式",
    h: "袋",
    j: "箱",
    k: "缶",
    m: "坪",
    n: "冊",
    p: "紙袋",
    q: "Ｐ袋",
    r: "Ｐ包",
    s: "束",
    t: "ケース",
    u: "㎏",
    v: "ｍ",
    w: "㎡",
    x: "ｇ",
    z: "他"
};

function creditConverter(value: string): string{
    return unitMap[value] ?? value;
}