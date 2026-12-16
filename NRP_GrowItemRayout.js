//=============================================================================
// NRP_GrowItemRayout.js
//=============================================================================

/*:
 * @target MZ
 * @plugindesc v1.00 Show actor stats when selecting a target for a growth item.
 * @author Takeshi Sunagawa (https://newrpg.seesaa.net/)
 * @url https://newrpg.seesaa.net/article/499770407.html
 *
 * @help When you select an item that permanently increases any of the
 * six stats below, the target window shows each actor's current
 * stats in two columns. The default layout is as follows.
 *
 * Attack        Defense
 * M.Attack      M.Defense
 * Agility       Luck
 *
 * Stat names come from the Terms tab in the database.
 * As on the status screen, current values include bonuses from
 * equipment and traits.
 *
 * Items that increase only Max HP or Max MP keep the usual layout.
 * If an item also restores HP or MP, the stat layout still applies
 * as long as it increases at least one of the six stats above.
 * This plugin does not affect target selection for skills.
 *
 * -------------------------------------------------------------------
 * [DisplayParameters]
 * -------------------------------------------------------------------
 * Enter stat IDs separated by commas. The window fills each row
 * from left to right before moving to the next row.
 *
 * 0: Max HP, 1: Max MP, 2: Attack, 3: Defense,
 * 4: M.Attack, 5: M.Defense, 6: Agility, 7: Luck
 *
 * For example, enter 2,3,4,5,7,6 to swap Agility and Luck.
 * You can also specify a range such as 2~7.
 * Invalid IDs are ignored. If the field is blank or contains
 * no valid IDs, the default layout is used.
 *
 * -------------------------------------------------------------------
 * [DisplayOriginalParam]
 * -------------------------------------------------------------------
 * Enable this option to show the base value in parentheses
 * after the current value, e.g. Attack 125 (60).
 * This option is off by default. Enabling it gives the numbers
 * more space. If the text looks cramped, increase ActorWindowWidth.
 *
 * -------------------------------------------------------------------
 * [ActorWindowWidth]
 * -------------------------------------------------------------------
 * Set the width of the target window in pixels for growth items.
 * The window cannot exceed the screen width.
 * Text may shrink if the window is narrow or you list many stats.
 *
 * -------------------------------------------------------------------
 * [Plugin Order]
 * -------------------------------------------------------------------
 * Place this plugin below other plugins that change how the
 * target selection window is drawn.
 *
 * -------------------------------------------------------------------
 * [Terms]
 * -------------------------------------------------------------------
 * There are no restrictions.
 * You may modify, redistribute, and use this plugin commercially.
 * Giving credit is optional.
 * The author assumes no liability but will address bugs as
 * far as possible.
 *
 * @-----------------------------------------------------
 * @ [Plugin Parameters]
 * @-----------------------------------------------------
 *
 * @param DisplayParameters
 * @type string
 * @default 2,3,4,5,6,7
 * @desc Stat IDs in row order. Use commas or ranges such as 2~7.
 * 0: Max HP, 1: Max MP, 2: Attack through 7: Luck
 *
 * @param DisplayOriginalParam
 * @type boolean
 * @default false
 * @desc Show the base stat without equipment or other bonuses
 * in parentheses after the current value.
 *
 * @param ActorWindowWidth
 * @type number
 * @min 1
 * @default 680
 * @desc Target window width in pixels for growth items.
 * The maximum is the screen width.
 */

/*:ja
 * @target MZ
 * @plugindesc v1.00 成長アイテム使用時のレイアウト設定。
 * @author 砂川赳（http://newrpg.seesaa.net/）
 * @url https://newrpg.seesaa.net/article/499770407.html
 *
 * @help 成長アイテム使用時にＨＰとＭＰしか表示されない問題を改善します。
 * 攻撃力、防御力、魔法力、魔法防御、敏捷性、運のいずれかを
 * 成長させるアイテムの対象選択時に、現在の能力を２列で表示します。
 *
 * 初期設定の並び順は以下の通りです。
 * 
 * 攻撃力　防御力
 * 魔法力　魔法防御
 * 敏捷性　運
 *
 * 表示名にはデータベースの用語を使用します。
 * 数値はステータス画面と同じ、装備・特徴などの補正を含む現在値です。
 * 
 * 最大ＨＰやＭＰだけを成長させるアイテムは通常表示のままです。
 * 回復効果を併せ持つ場合も、攻撃力～運の成長があれば成長表示にします。
 * スキルの対象選択画面には適用しません。
 *
 * -------------------------------------------------------------------
 * ■表示するパラメータ
 * -------------------------------------------------------------------
 * IDをカンマ区切りで指定します。左→右→次の段の順で表示します。
 * 0:最大ＨＰ、1:最大ＭＰ、2:攻撃力、3:防御力、4:魔法力、
 * 5:魔法防御、6:敏捷性、7:運
 * 例：2,3,4,5,7,6（敏捷性と運を入れ替え）
 * 2~7 のような範囲指定も可能です。空欄なら初期設定を使用します。
 * 無効なIDは無視します。有効なIDがなければ初期設定を使用します。
 *
 * -------------------------------------------------------------------
 * ■素の能力値を表示
 * -------------------------------------------------------------------
 * オンにすると、現在値の右に素の能力値を括弧付きで表示します。
 * 例：攻撃力 125 (60)
 * 初期設定はオフです。オンの場合は数値の表示領域を広げます。
 * 表示が窮屈な場合は「成長時のウィンドウ横幅」を広げてください。
 *
 * -------------------------------------------------------------------
 * ■アイテム使用時のウィンドウ横幅
 * -------------------------------------------------------------------
 * ピクセル単位で指定します。画面幅を超える場合は画面幅に収めます。
 * 幅を狭くした場合や多数の項目を指定した場合は文字が縮小されます。
 *
 * -------------------------------------------------------------------
 * ■配置順
 * -------------------------------------------------------------------
 * 対象選択画面の描画を変更するプラグインより下に配置してください。
 *
 * -------------------------------------------------------------------
 * ■利用規約
 * -------------------------------------------------------------------
 * 特に制約はありません。
 * 改変、再配布自由、商用可、権利表示も任意です。
 * 作者は責任を負いませんが、不具合については可能な範囲で対応します。
 *
 * @-----------------------------------------------------
 * @ プラグインパラメータ
 * @-----------------------------------------------------
 * 
 * @param DisplayParameters
 * @text 表示するパラメータ
 * @type string
 * @default 2,3,4,5,6,7
 * @desc 左→右→次の段の順。カンマ区切り・範囲指定可。
 * 0:最大HP, 1:最大MP, 2:攻撃～7:運
 *
 * @param DisplayOriginalParam
 * @text 素の能力値を表示
 * @type boolean
 * @default false
 * @desc 現在値の右に、装備品などの補正を除いた能力値を()内に表示。
 *
 * @param ActorWindowWidth
 * @text 成長時のウィンドウ横幅
 * @type number
 * @min 1
 * @default 680
 * @desc 成長アイテムの対象選択ウィンドウの横幅（ピクセル）。
 * 画面幅を超える場合は画面幅に収めます。
 */

(function() {
"use strict";

const PLUGIN_NAME = "NRP_GrowItemRayout";
const parameters = PluginManager.parameters(PLUGIN_NAME);
const defaultParameters = [2, 3, 4, 5, 6, 7];
const pDisplayParameters = textToArray(parameters["DisplayParameters"]);
const pDisplayOriginalParam = parameters["DisplayOriginalParam"] === "true";
const width = Number(parameters["ActorWindowWidth"]);
const pActorWindowWidth = Number.isFinite(width) && width > 0 ? width : 680;

/**
 * ●カンマ区切りのパラメータIDを配列に変換
 */
function textToArray(text) {
    const result = [];
    for (const token of String(text || "").split(",")) {
        const match = token.trim().match(/^([0-7])(?:\s*~\s*([0-7]))?$/);
        if (!match) {
            continue;
        }
        const start = Number(match[1]);
        const end = match[2] === undefined ? start : Number(match[2]);
        const step = start <= end ? 1 : -1;
        for (let id = start; ; id += step) {
            result.push(id);
            if (id === end) {
                break;
            }
        }
    }
    return result.length ? result : defaultParameters.slice();
}

/**
 * ●攻撃力～運の成長効果を持つアイテムか？
 */
function isGrowItem(item) {
    return DataManager.isItem(item) && item.effects.some(effect =>
        effect.code === Game_Action.EFFECT_GROW &&
        effect.dataId >= 2 && effect.dataId <= 7 && effect.value1 > 0
    );
}

// ----------------------------------------------------------------------------
// Scene_ItemBase
// ----------------------------------------------------------------------------

/**
 * ●表示前に横幅と描画モードを更新
 * ※元のshowActorWindowで変更後の幅を用いて左右に配置する。
 */
const _Scene_ItemBase_showActorWindow = Scene_ItemBase.prototype.showActorWindow;
Scene_ItemBase.prototype.showActorWindow = function() {
    this._actorWindow.setGrowItemLayout(isGrowItem(this.item()));
    _Scene_ItemBase_showActorWindow.apply(this, arguments);
};

// ----------------------------------------------------------------------------
// Window_MenuActor
// ----------------------------------------------------------------------------

/**
 * ●成長アイテム用の表示に切り替え
 */
Window_MenuActor.prototype.setGrowItemLayout = function(growItem) {
    if (this._growItemNormalWidth === undefined) {
        this._growItemNormalWidth = this.width;
    }
    const width = growItem
        ? Math.min(Math.round(pActorWindowWidth), Graphics.boxWidth)
        : this._growItemNormalWidth;
    const changed = this._growItemLayout !== growItem || this.width !== width;
    this._growItemLayout = growItem;
    if (this.width !== width) {
        this.move(this.x, this.y, width, this.height);
        this.createContents();
    }
    if (changed) {
        // refreshにより以前のＨＰ・ＭＰ・ＴＰスプライトも非表示になる。
        this.refresh();
    }
};

/**
 * ●アクター１人分のステータス描画
 */
const _Window_MenuActor_drawItemStatus = Window_MenuActor.prototype.drawItemStatus;
Window_MenuActor.prototype.drawItemStatus = function(index) {
    if (!this._growItemLayout) {
        _Window_MenuActor_drawItemStatus.apply(this, arguments);
        return;
    }

    const actor = this.actor(index);
    const rect = this.itemRect(index);
    // 顔画像の領域を確保し、残りの横幅を２列に分割する。
    const x = rect.x + 180;
    const statusWidth = Math.max(1, rect.width - 180 - this.itemPadding());
    const columnGap = 16;
    const columnWidth = Math.max(1, (statusWidth - columnGap) / 2);
    const rows = 1 + Math.ceil(pDisplayParameters.length / 2);
    const lineHeight = Math.min(this.lineHeight(), Math.floor(rect.height / rows));
    const y = rect.y + Math.floor((rect.height - lineHeight * rows) / 2);

    this.resetFontSettings();
    this.drawActorName(actor, x, y, statusWidth);
    // 名前描画側でフォントをリセットするプラグインにも対応。
    this.resetFontSettings();
    this.contents.fontSize = Math.min(this.contents.fontSize, Math.max(1, lineHeight - 4));
    for (let i = 0; i < pDisplayParameters.length; i++) {
        const paramId = pDisplayParameters[i];
        const paramX = x + i % 2 * (columnWidth + columnGap);
        const paramY = y + (1 + Math.floor(i / 2)) * lineHeight;
        this.drawGrowItemParam(actor, paramId, paramX, paramY, columnWidth);
    }
    this.resetFontSettings();
};

/**
 * ●能力名と現在値の描画
 */
Window_MenuActor.prototype.drawGrowItemParam = function(actor, paramId, x, y, width) {
    const value = actor.param(paramId);
    // ステータス画面と同じ素の値を、桁数を切り捨てずに表示する。
    const valueText = pDisplayOriginalParam
        ? value + " (" + actor.paramBase(paramId) + ")"
        : value;
    const valueRate = pDisplayOriginalParam ? 0.68 : 0.45;
    const valueWidth = Math.min(width * valueRate, Math.max(60, this.textWidth(String(valueText))));
    const nameWidth = Math.max(1, width - valueWidth - 8);
    this.changeTextColor(ColorManager.systemColor());
    this.drawText(TextManager.param(paramId), x, y, nameWidth);
    this.resetTextColor();
    this.drawText(valueText, x + width - valueWidth, y, valueWidth, "right");
};

})();
