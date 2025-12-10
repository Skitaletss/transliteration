import { useEffect, useState, type JSX } from "react";

const transliterationMap: { [key: string]: string } = {
  'а': 'a', 'б': 'b', 'в': 'v', 'г': 'h', 'ґ': 'g', 'д': 'd', 'е': 'e', 'є': 'ye',
  'ж': 'zh', 'з': 'z', 'и': 'y', 'і': 'i', 'ї': 'yi', 'й': 'y', 'к': 'k', 'л': 'l',
  'м': 'm', 'н': 'n', 'о': 'o', 'п': 'p', 'р': 'r', 'с': 's', 'т': 't', 'у': 'u',
  'ф': 'f', 'х': 'kh', 'ц': 'ts', 'ч': 'ch', 'ш': 'sh', 'щ': 'shch', 'ь': '',
  'ю': 'yu', 'я': 'ya',
  'А': 'A', 'Б': 'B', 'В': 'V', 'Г': 'H', 'Ґ': 'G', 'Д': 'D', 'Е': 'E', 'Є': 'Ye',
  'Ж': 'Zh', 'З': 'Z', 'И': 'Y', 'І': 'I', 'Ї': 'Yi', 'Й': 'Y', 'К': 'K', 'Л': 'L',
  'М': 'M', 'Н': 'N', 'О': 'O', 'П': 'P', 'Р': 'R', 'С': 'S', 'Т': 'T', 'У': 'U',
  'Ф': 'F', 'Х': 'Kh', 'Ц': 'Ts', 'Ч': 'Ch', 'Ш': 'Sh', 'Щ': 'Shch', 'Ь': '',
  'Ю': 'Yu', 'Я': 'Ya',
  'ы': 'y', 'э': 'e', 'ъ': '', 'ё': 'yo',
  'Ы': 'Y', 'Э': 'E', 'Ъ': '', 'Ё': 'Yo'
};

const transliterate = (text: string): string => {
  return text.split('').map(char => {
    return transliterationMap[char] || char;
  }).join('');
};

export function TransliterationHook(): JSX.Element {
  const [inputText, setInputText] = useState<string>('');
  const [outputText, setOutputText] = useState<string>('');

  useEffect(() => {
    const transliterated = transliterate(inputText);
    setOutputText(transliterated);
  }, [inputText]);

  return (
    <div className="transliteration-card">
      <h1 className="title">Transliteration of text</h1>
      
      <div className="input-section">
        <textarea
          className="text-input"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
        />
      </div>

      <div className="output-section">
        <div className="text-output">
          {outputText || ''}
        </div>
      </div>
    </div>
  );
}
