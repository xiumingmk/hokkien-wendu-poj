# Review of the Hokkien 文讀 deriver

25 December 2026, by Claude (Opus 5.6), for version 22e950e. The rules are not changed. Two exceptions are corrected (see section 3), and one comment.

## In short

1. **The rules are good.** For characters with one 廣韻 reading, the script prints a reading that Hokkien really has, tone included, in 99.7% of running classical text (98.7% with the rules alone).
2. **大 is not alone, but there are hundreds of such cases, not thousands.** 大 is stored at 唐佐切, which gives *tō*. Hokkien reads it by 徒蓋切, which gives *tāi* by rule. I could check 15,188 of the 27,611 stored words. In 167 of them at least two independent sources point to another 廣韻 or 集韻 position, and 123 of those hold up after a look by hand. Only 29 of the 123 are among the 3,000 most common characters, and two (大, 轉) are among the 1,000 most common.
3. **These are not faults of the deriver.** It gives the regular reading for the position it is handed. In this review the positions came from the project's later word table, which keeps one main position for each word. By the deriver's own rules, 39 of the 67 readings that no source confirms are intended or pass its test (see "Judged by the deriver's own rules").
4. **The table takes the first 廣韻 sound when the everyday sound is only in the 集韻.** This is the usual cause: in 48 of the 67 the Hokkien reading fits a 反切 that only the 集韻 has. 館 is stored at 古玩切, though Mandarin *guǎn* and Hokkien *koán* both follow 古緩切. For 大 the cause is different: Mandarin follows 唐佐切 and Hokkien 徒蓋切.
5. **A possible addition**, if readings closer to the dictionaries are wanted: a small table of Hokkien positions beside the shared ones. A first list of 144 characters is in [hokkien-positions.tsv](hokkien-positions.tsv).

## What was checked

- 220,207 recorded Hokkien readings of 14,864 characters from 32 source tables: the dictionaries and surveys named in the main README.
- The rules alone, and the rules with the exception list, against those readings.
- Every position of every character in 廣韻, 集韻 and 王三.
- Four texts: 孝經 and 大學 (where the position of every character has been settled), 千字文 and 三字經 (which have whole Hokkien readings).

The test is stricter than the one in the main README. Initial, final and tone must all come from **one** recorded reading, and readings marked 白 do not count. The mosaic is allowed for: *iang* matches Amoy *iong*, *ir* matches *u* or *i*, tone 6 matches tone 7, and so on. The 十五音 family counts as one source. Readings that were themselves made by rule were not used.

## 1. How good the script is

Characters with one 廣韻 position (7,860 with Hokkien data):

| | Running text | Top 1,000 | Top 3,000 | All |
|---|---|---|---|---|
| Rules, syllable and tone | 98.7% | 98.9% | 96.4% | 83.7% |
| With exceptions, syllable and tone | 99.7% | 100% | 98.5% | 85.1% |
| With exceptions, only readings marked literary | 98.2% | 98.5% | 91.6% | 81.7% |

The main README's figures (99.8 / 100 / 98.1 / 88.5) come out the same when I repeat its own looser test.

Whole texts, syllable and tone:

| Text | Characters checked | Rules | With exceptions |
|---|---|---|---|
| 孝經, at the settled positions | 1,859 | 95.8% | 99.5% |
| 大學, at the settled positions | 1,750 | 95.7% | 99.1% |
| 千字文, against its own Hokkien reading | 977 | 94.3% | 95.6% |
| 三字經, against its own Hokkien reading | 1,042 | 88.8% | 93.5% |

For 孝經 and 大學, "right" means that some source has the reading. For 千字文 and 三字經 it means the reading in that one text, at any stored position of the character. Many of those misses are choices, such as 讀 *tho̍k* where the script has *to̍k*.

**A gap in the present score.** The main README scores only characters with one 廣韻 reading. Characters with several make up 29% of running text and were never scored. When a character has several stored words, at least one of them gives a recorded reading for 98.9% of the 3,000 most common. But one position for each word is not always enough. In 孝經 and 大學, 56 of 3,612 characters (1.6%) stand at a position that no stored word of the character has as its own: 大 at 徒蓋切 16 times, 爭 at 側迸切 8 times, 辟 at 芳辟切 6 times.

## 2. The five kinds of error

| Kind | How many | Example |
|---|---|---|
| Wrong or missing rule | five or so small ones, each mending 2 to 5 characters | 挺 梃 鋌 艇 have *th-*, the rule gives *t-* |
| Stored position hidden by an exception | 42 of 242 exception readings | 大 *tāi*, 斥 *thek*, 註 *chù* |
| Several positions, the wrong one taken for Hokkien | 123 firm; see below for the doubtful ones | 館 stored at 古玩切 *koàn*, read *koán* (古緩切) |
| Truly irregular in Hokkien | about 200 exception readings; 417 more words that nothing explains | 不 *put*, 統 *thóng* |
| Dictionary slip, or the reading of another word | 42 clear cases of a linked word; the rest cannot be counted | 屍 read as 尸, 抄 read as 鈔 |

### Cases like 大

| | Words | In the top 3,000 |
|---|---|---|
| Two or more independent sources point to another position | 167 | 40 |
| of these, clear or probable after a look by hand | **123** | **29** |
| of these, doubtful or really another word | 44 | 11 |
| The same, but only one source | 451 | not judged |
| Character with several stored words, reading fits a position that none of them has | 129 | 52, of which 26 hold up |

So the firm number is about 150 to 200. If every weak case were real, it would be about 750. The 6,698 words whose other position would give a different syllable or tone are only the pool to search: in nearly all of them Hokkien follows the stored position, or there is no evidence.

- 67 of the 123 now print a reading that none of the Hokkien sources used here has. Ten of those 67 are in the top 3,000: 館 孺 燥 突 恂 叩 誹 挺 廖 幟.
- These 67 were checked a second time, with 白 readings, variant characters and the words inside the dictionary entries included. Still none has them. The 1604 Manila table lists 14 of the 67, and never with the reading the script prints.
- Southern Min tables outside the reference varieties (Teochew, Huizhou, Longyan, Leizhou, Hainan and others) do have the printed reading for 11 of the 67. Of the ten common ones that is only 突 *thut*, in 博羅, 惠陽 and 三亞.
- Books held only as scans, such as 彙音妙悟, could not be checked.
- For 47 of the 123 the stored position is attested too, only much less often (搏 *pok* beside *phok*). Under the rule that any dictionary is enough, these are not errors.
- 12,423 words have no recorded Hokkien reading in these sources, so nothing can be said about them.

Two tests of the method:
- **Chance.** Giving each character the extra positions of an unrelated character with the same sound still produced matches. Roughly 15% of the hits may be coincidence. This is why the list was read by hand.
- **Unseen sources.** I chose positions from half of the sources and checked them against the other half, six times. The other half confirmed 442 of 481 choices (92%). It confirmed the stored position in only 146 (30%).

### Judged by the deriver's own rules

The test in this review is stricter than the deriver's. It scores the tone, wants initial and final from one reading, and leaves out 白讀. The deriver keeps the Middle Chinese tone on purpose, does not score it, and leaves a character to the rules when its dictionary reading belongs to another position. Sorted by those rules, the 67 are:

| | Words | In the top 3,000 |
|---|---|---|
| Same syllable, only the tone differs: intended | 34 | 8: 館 孺 燥 突 恂 叩 誹 挺 |
| Syllable differs, but it passes the deriver's own test | 5 | 0 |
| Fails that test, and no reason is recorded | 28 | 2: 廖 幟 |

Both common ones depend on the position. The word table hands over 力救切 for 廖 and 式吏切 for 幟. The Hokkien readings follow two 集韻 positions: 廖 at 力弔切 gives *liāu* (25 independent sources), and 幟 at 職吏切 gives *chì* (6). They also have other 廣韻 positions whose syllable is attested, 落蕭切 *liâu* and 昌志切 *chhì*. The other 26 are rare, and the README prefers the 反切 reading for a rare character when the evidence is weak.

This sorting rests on the README and the decision log (D1 to D11) in the annotated script. The conversation in which the script was made was not read in full.

## 3. The exception list

By cause ([exceptions-by-cause.tsv](exceptions-by-cause.tsv)):

- **42 readings are regular** at another position of the same character. They belong in a table of positions too, with their 反切. They also stay in the script, because without them it would lose readings like 大 *tāi* at 唐佐切 when used on its own.
- **23 readings have a tone that no source has**, because an exception replaces only the syllable. This is the design, not an error. 恍 prints *hong* (sources *hóng*), 挺 *thěng* (*théng*), 膨 *phēng* (*phêng*), 圃 *phò͘* (*phó͘*), 竣 *chhun* (*chùn*). Six of them are also among the 43, and there the right position mends the tone too.
- **183 readings are irregular** and are where they belong.

Three corrections were made after a second check on 25 December 2026:

- 崇 now prints *chông*, not *chiông*. 甘字典, the MOE dictionary, Douglas and nearly every survey have *chông*. Wiktionary marks *chông* as literary and *chiông* as vernacular (in the place name 崇武).
- 楫 now prints *chhip*, not *chip*. 甘字典 and most sources have *chhip*; only 南靖, 華安 and 臺北 have *chip*. It moves to the irregular words, because no position gives *chhip*.
- 粗 is added to the list of positions. The 廣韻 has it only at 徂古切 (*chǒ͘*), but Hokkien reads it as 麤, 倉胡切 (*chho͘*). The script itself still leaves 粗 to the rules.

## 4. Tones

The script always prints the Middle Chinese tone, by design. This is what that costs:

- 全濁上 is tone 7 outside Quanzhou for 138 of 174 common characters (79%), as the design expects. 26 are read in tone 2 instead, such as 釜 and 輔, and nearly all those with an aspirated initial (挺 艇 殄 痞).
- 91 words have the right syllable, but no source has the tone the script prints, and no position explains it. 16 are in the top 3,000, such as 統 *thóng*, 訪 *hóng* and 酣 *ham*.

**Decided on 25 December 2026:** the script keeps the pure Middle Chinese tone. The tone Hokkien really uses belongs in the dictionaries.

## 5. Regional differences

I looked for contrasts that a variety keeps and the script merges, in initials and finals. Nothing worth adding turned up.

| Kept by the script | Evidence |
|---|---|
| 陽韻 *iang* | solid in 13 Zhangzhou tables, partly in Taiwan (嘉義 24 of 55); almost absent in Amoy and Quanzhou |
| 魚韻 *ir* | solid in seven of nine Quanzhou tables, and in 詔安; absent in 晉江 and 石獅 |
| 侯韻 *io* | 泉州 47 of 59, 南安 33 of 40, 晉江 33 of 40, 石獅 24 of 32, 惠安 26 of 37; weak in 永春, 德化 and 金門 |
| 痕/殷 *irn* | 惠安 14 of 14, 德化 11 of 14, 永春 10 of 14, 南安 8 of 12; the 泉州 city table has none |
| 日母 *j* | solid in Zhangzhou, 高雄, 嘉義 and old Amoy; lost in modern Amoy, 臺北 and most of Quanzhou |
| Tone 6 | 泉州, 南安, 惠安, 德化 and 安溪; not in 永春, 金門 or 石獅, nor in any Amoy, Zhangzhou or Taiwan table |

Two contrasts are left out, and I would keep them out:
- 蒸韻入聲 *-it* (職 *chit*, 直 *ti̍t*) is separate from 青韻 *-ek* in 漳浦, 雲霄, 東山 and 嘉義. The decision log puts it in the colloquial layer.
- 登/庚二 *-irng* in Quanzhou was tried before and dropped, for good reasons.

One practical point: because only Quanzhou keeps 全濁上 apart from 去, the Quanzhou tables are the only Hokkien evidence that can decide between two such positions of one character.

## 6. Possible changes, in order

None of these repairs a fault in the rules. They matter only if the output should follow the recorded readings more closely.

1. **A table of Hokkien positions.** Each row holds a character, the stored position, the Hokkien position, its 反切 and the reason. The script looks there first and then applies the ordinary rules, so syllable and tone both come out right. The shared positions stay as they are, and other languages can have a table of the same kind. Start from the 73 clear rows of the list, judge the 71 probable ones, and copy the 42 regular exceptions into it.
2. **Let an exception carry a tone.** Decided against for the script (section 4). A dictionary built with it can show the recorded tone for those 23 and for the 91 words with a settled Hokkien tone.
3. **Put a scoring test in the repository.** [test/check-tables.mjs](../../test/check-tables.mjs) now checks that the script still gives every reading in the two tables here. The scoring program and the program that builds the tables are still missing. The scoring test should cover tone, and characters with several readings.
4. **Fill the missing positions** of common characters (爭 at 側迸切, 予 at 余呂切, 載 at 作亥切 and others), so that a text can be read at the right one.
5. **Print the usual reading beside the rule reading** where they differ. For 274 words the printed form is attested, but another reading has at least four times as many sources (博 *pok*, usually *phok*). 57 of them are in the top 3,000.
6. **Small rules.** 定母 青韻 上聲 *th-* (挺 梃 鋌 艇), 知母 清韻 平聲 *ch-* (貞 楨 禎), 羣母 殷韻 平聲 *kh-* (勤 懃 芹), 曉母 殷韻 *him* (欣 訢 忻 昕), 幫母 唐韻 入聲 *ph-* (鎛 髆 簙). They replace a few exceptions and add little.
7. **Small slips, now corrected.** The README had 站 *chàm* (the script gives *tàm*, 陟陷切), a comment on the 並母 宵韻 rule had 鰾 *phiāu* (the script gives *phiǎu*), and the README counted both 242 and 244 exception readings.

**What I would not do:** let the script pick, by itself, whichever other position happens to match a dictionary. Of the 167 matches with two sources, 44 did not hold up, and matches with one source will be worse. A program should propose, and a judge should decide.

## 7. Limits

- The positions were chosen from the same sources that are then used to score, so adding them must raise the score. The test with unseen sources above is the fair measure.
- 雅俗通 and 1837 漳浦 list many characters that may never have been read aloud. They count together as one source for that reason.
- 彙音妙悟 was not available as text. It would be the best single addition, since it is independent of the 十五音 family and separates 全濁上 from 去.
- The doubtful cases need the entries themselves, not only counts.

## Files

- [hokkien-positions.tsv](hokkien-positions.tsv): 144 characters with the stored position, the Hokkien position, its 反切, the number of independent sources and a verdict. A proposal, not used by the script.
- [exceptions-by-cause.tsv](exceptions-by-cause.tsv): all 242 exception readings, sorted by cause.

The tables with the dictionary readings are not here, because several of those dictionaries are in copyright.
