import { useEffect, useState } from 'react';
import { Button } from './ui/button';
import { ButtonGroup } from './ui/button-group';
import { Field, FieldLabel } from './ui/field';
import { Input } from './ui/input';
import { AudioLinesIcon } from './ui/audio-lines';
import { Loader } from 'lucide-react';

function Section({ font, setFont }) {
  const [state, setState] = useState('');
  const [data, setData] = useState([]);
  const [error, setError] = useState(false);
  const [audioPlay, setAudioPlay] = useState(false);
  const [loading, setLoading] = useState(false);

  const fontClasses = {
    sans: 'font-sans',
    serif: 'font-serif',
    mono: 'font-mono',
    pacifico: 'font-pacifico',
    cinzel: 'font-cinzel',
    bangers: 'font-bangers',
  };

  const handleSearch = (word) => {
    if (word.trim() === '') {
      setError(true);
      return;
    }

    setLoading(true)
    const encodeWord = encodeURIComponent(word);
    fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeWord}`)
      .then((res) => res.json())
      .then((res) => {
        if (res.title) {
          setError(true);
          setData([]);
        } else {
          setData(res);

          setError(false);
        }
      })
      .catch((err) => {
        setError(true);
      }).finally(()=>{
        setLoading(false)
      })
  };

  function handleDown(evt) {
    if (evt.key === 'Enter') {
      handleSearch(evt.target.value);
    }
  }

  return (
    <section>
      <div className="p-5 max-w-[716px] w-full mx-auto">
        <Field>
          <FieldLabel htmlFor="input-button-group">Search</FieldLabel>
          <ButtonGroup>
            <Input
              id="input-button-group"
              onKeyDown={handleDown}
              value={state}
              onChange={(e) => {
                setState(e.target.value);
                if (e.target.value.trim() !== '') setError(false);
              }}
              placeholder="Type to search..."
              className={`border ${
                error && state.trim() === '' ? 'border-red-500' : 'border-gray-300'
              } rounded-md p-2 w-full`}
            />

            <Button
              variant="outline"
              className={`border ${
                error && state.trim() === '' ? 'border-red-500' : 'border-gray-300'
              }`}
            >
              <label htmlFor="input-button-group">
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 15 15"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M10 6.5C10 8.433 8.433 10 6.5 10C4.567 10 3 8.433 3 6.5C3 4.567 4.567 3 6.5 3C8.433 3 10 4.567 10 6.5ZM9.30884 10.0159C8.53901 10.6318 7.56251 11 6.5 11C4.01472 11 2 8.98528 2 6.5C2 4.01472 4.01472 2 6.5 2C8.98528 2 11 4.01472 11 6.5C11 7.56251 10.6318 8.53901 10.0159 9.30884L12.8536 12.1464C13.0488 12.3417 13.0488 12.6583 12.8536 12.8536C12.6583 13.0488 12.3417 13.0488 12.1464 12.8536L9.30884 10.0159Z"
                    fill="currentColor"
                    fill-rule="evenodd"
                    clip-rule="evenodd"
                  ></path>
                </svg>
              </label>
            </Button>
          </ButtonGroup>
        </Field>
        {error && state.trim() === '' && (
          <p className="text-red-500 mt-1 text-sm">Whoops, can’t be empty…</p>
        )}

        {data[0] && (
          <div>
            <div className="mt-6 flex mb-8 items-center justify-between md:mb-10">
              <div>
                <h1 className={`font-bold text-[32px] md:text-[64px] mb-2  ${fontClasses[font]}`}>
                  {data[0].word}
                </h1>
                <p
                  className={`font-normal text-[18px] md:text-[24px] text-[#A445ED] mb-2  ${fontClasses[font]}`}
                >
                  {data[0].phonetic ? data[0].phonetic : data[0].phonetics?.[2]?.text || 'No data'}
                </p>
              </div>

              <button
                className="w-12 h-12 md:w-[80px] md:h-[80px] bg-[#A445ED] cursor-pointer flex items-center justify-center rounded-[50%] "
                onClick={() => {
                  const audioUrl = data[0]?.phonetics?.find((p) => p.audio)?.audio;
                  if (audioUrl) {
                    const audio = new Audio(audioUrl);
                    audio.onended = () => {
                      setAudioPlay(false);
                    };

                    console.log(audioPlay);
                    setAudioPlay(true);
                    audio.play();
                    console.log(audioPlay);
                  } else {
                    console.log('Audio topilmadi');
                  }
                }}
              >
                {audioPlay ? (
                  <AudioLinesIcon />
                ) : (
                  <svg
                    width="35"
                    height="35"
                    viewBox="0 0 15 15"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M3.24182 2.32181C3.3919 2.23132 3.5784 2.22601 3.73338 2.30781L12.7334 7.05781C12.8974 7.14436 13 7.31457 13 7.5C13 7.68543 12.8974 7.85564 12.7334 7.94219L3.73338 12.6922C3.5784 12.774 3.3919 12.7687 3.24182 12.6782C3.09175 12.5877 3 12.4252 3 12.25V2.75C3 2.57476 3.09175 2.4123 3.24182 2.32181ZM4 3.57925V11.4207L11.4288 7.5L4 3.57925Z"
                      fill="currentColor"
                      fill-rule="evenodd"
                      clip-rule="evenodd"
                    ></path>
                  </svg>
                )}
              </button>
            </div>

            <div className="flex items-center gap-4 mb-8">
              <h2 className={`font-bold md:text-[24px] text-[18px] ${fontClasses[font]} italic`}>
                {data[0].meanings[0].partOfSpeech}
              </h2>

              <span className="w-full h-px bg-[#E9E9E9]"></span>
            </div>

            <div>
              <h3 className={`text-[24px] ${fontClasses[font]} mb-[17px] text-[#757575]`}>
                Meaning
              </h3>

              <ul className="flex flex-col gap-[13px] mt-4 mb-4 pl-5 list-disc marker:text-[#8F19E8]">
                {data[0].meanings[0].definitions.map((el, index) => {
                  return (
                    <li key={index} className="marker:">
                      <p className={`text-[15px] md:text-[18px] ml-5 ${fontClasses[font]}`}>
                        {el.definition}
                      </p>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="flex gap-6 mb-[33px] md:mb-10">
              <h3 className={`text-[18px] md:text-[24px] ${fontClasses[font]}`}>Synonyms</h3>

              <p
                className={`text-[16px] md:text-[24px] text-[#A445ED] font-bold cursor-pointer`}
                onClick={(evt) => {
                  const word = evt.target.outerText;
                  setState(word);
                  handleSearch(word);
                }}
              >
                {data[0].meanings[0].synonyms[0] ? data[0].meanings[0].synonyms[0] : 'No synonyms'}
              </p>
            </div>

            <div className="flex items-center gap-4 mb-8">
              <h2 className={`font-bold md:text-[24px] text-[18px] ${fontClasses[font]} italic`}>
                {data[0].meanings[1].partOfSpeech ? data[0].meanings[1].partOfSpeech : 'No data'}
              </h2>

              <span className="w-full h-px bg-[#E9E9E9]"></span>
            </div>

            <div>
              <h3 className={`text-[24px] ${fontClasses[font]} mb-[17px] text-[#757575]`}>
                Meaning
              </h3>

              <ul className="flex flex-col gap-[13px] mt-4 mb-4 pl-5 list-disc marker:text-[#8F19E8]">
                {data[0].meanings[1].definitions.map((el, index) => {
                  return (
                    <li key={index} className="marker:">
                      <p className={`text-[15px] md:text-[18px] ml-5 ${fontClasses[font]}`}>
                        {el.example ? el.example : 'No data'}
                      </p>
                    </li>
                  );
                })}
              </ul>
            </div>

            <hr className="w-full h-px mt-[32px] mb-6 bg-[#E9E9E9]" />

            <div className="md:flex flex-col">
              <h3 className={`text-[14px] ${fontClasses[font]} mb-2`}>Source</h3>
              <a href={data[0].sourceUrls} target="_blank">
                https://en.wiktionary.org/wiki/{data[0].word}
              </a>
            </div>
          </div>
        )}

        {loading && <Loader className="animate-spin fixed top-3/6 left-3/6 " />}

        {error && (
          <div className="pt-[100px] text-center">
            <div className="inline-block text-[222px] mb-[44px] ">😕</div>
            <h2 className={`text-[20px] ${fontClasses[font]} mb-6 font-bold`}>
              No Definitions Found
            </h2>
            <p className={`text-[15px] md:text-[18px] ml-5 ${fontClasses[font]}`}>
              Sorry pal, we couldn't find definitions for the word you were looking for. You can try
              the search again at later time or head to the web instead.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

export default Section;
