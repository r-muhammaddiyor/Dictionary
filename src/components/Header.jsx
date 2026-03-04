import { ThemeToggle } from './ui/animated-theme-toggler';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
  SelectLabel,
} from './ui/select';

function Header({ font, setFont }) {
  function handleChange(e) {
    setFont(e.target.value);
  }

  const fontClasses = {
    sans: 'font-sans',
    serif: 'font-serif',
    mono: 'font-mono',
    pacifico: 'font-pacifico',
    cinzel: 'font-cinzel',
    bangers: 'font-bangers',
  };

  return (
    <header className="pt-6 pb-6 md:pt-[58px] md:pb-[51px]">
      <div className="p-5 flex items-center justify-between max-w-[716px] w-full mx-auto">
        {/* logo */}

        <a href="/" className="inline-block w-[28px] h-[32px] md:w-[32px] md:h-[36px]">
          <img src="./logo.svg" alt="logo" className="w-full" />
        </a>

        <div className="flex items-center justify-between gap-4">
          <Select value={font} onValueChange={setFont}>
            <SelectTrigger className={`w-full max-w-48 ${fontClasses[font]}`}>
              <SelectValue placeholder="Select a font" />
            </SelectTrigger>

            <SelectContent>
              <SelectGroup>
                <SelectLabel>Font Family</SelectLabel>
                <SelectItem value="sans" className="font-sans">
                  Sans serif
                </SelectItem>
                <SelectItem value="serif" className="font-serif">
                  Serif
                </SelectItem>
                <SelectItem value="mono" className="font-mono">
                  Mono
                </SelectItem>
                <SelectItem value="pacifico" className="font-pacifico">
                  Pacifico
                </SelectItem>
                <SelectItem value="cinzel" className="font-cinzel">
                  Cinzel
                </SelectItem>
                <SelectItem value="bangers" className="font-bangers">
                  Bangers
                </SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
          <div className="pl-4 border-l border-[#E9E9E9]">
            <ThemeToggle />
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
