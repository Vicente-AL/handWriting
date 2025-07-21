"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Script from "next/script";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Fieldset } from "@/components/ui/Fieldset";
import { Select } from "@/components/ui/Select";
import { SelectOption } from "@/components/ui/SelectOption";
import { Input } from "@/components/ui/Input";
import { CheckBox } from "@/components/ui/Checkbox";
interface CustomizationOption
{
  handwriting: string,
  fontSize: number,
  inkColor: string,
  pageSize: string,
  effects: string,
  resolution: string,
  verticalPosition: number,
  wordSpacing: number,
  letterSpacing: number,
  paperMargin: boolean,
  parperLine: boolean
}

export default function Home ()
{
  const [ options, setOptions ] = useState<CustomizationOption>();
  useEffect( () =>
  {
    const localPref = localStorage.getItem( "prefers-theme" );
    const isDark =
      localPref === "dark" ||
      ( !localPref &&
        window.matchMedia( "(prefers-color-scheme: dark)" ).matches );
    document.body.classList.toggle( "dark", isDark );
  }, [] );

  const toggleTheme = () =>
  {
    const current = document.body.classList.contains( "dark" );
    document.body.classList.toggle( "dark", !current );
    localStorage.setItem( "prefers-theme", current ? "light" : "dark" );
  };

  const handleSelectChange = ( event: HTMLElementEventMap, name: string ) =>
  {
    // setOptions( { ...options, [ name ]: event.target.value } );
  }

  return (
    <main className="">
      <Button size="icon" className="cursor-pointer absolute top-[100px] right-[150px] border-none bg-transparent p-0 hover:bg-transparent" onClick={ () => toggleTheme() }>
        <Image src={ "/images/sun.svg" } alt="Toggle theme" width={ 35 } height={ 35 } className="dark:hidden" />
        <Image src={ "/images/moon.svg" } alt="Toggle theme" width={ 25 } height={ 25 } className="hidden dark:block" />

      </Button>

      <h1 className="text-[3rem] max-[768px]:mt-[20px] font-primary">Text to Handwriting</h1>
      <div className="p-[10px_10px] text-[1.2rem]">
        <br />
        <br />
        <form>
          <div className="flex flex-wrap">
            <div className=" flex flex-col">
              <div>
                <h2 className="mt-[0px]">Input</h2>
                <Label htmlFor="note" className="pb-[5px] text-[0.75rem]">Type/Paste text here</Label>
              </div>
              <div className="flex-1 w-full overflow-x-auto">
                <div className="w-[400px] paper-page  border-[1px] border-solid  text-[10pt] relative top-0  overflow-y-auto leading-[1.5em] p-4" style={ { background: 'white' } }>
                  <div contentEditable className="h-[50px] border-solid border-[0px_0px_2px_0px] border-b-[#ffbdc8] outline-none"></div>
                  <div className="flex">
                    <div className="w-[50px] h-[100%] box-border self-stretch inline-block border-solid border-[0px_2px_0px_0px] border-r-[#ffbdc8] top-[0px] pt-[50px] overflow-x-hidden left-0 outline-none absolute" contentEditable ></div>
                    <div contentEditable id="note" className="w-full bg-custom-gradient outline-none min-h-[514px] p-[5px] pl-[55px]">
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                      Ut rhoncus dui eget tortor feugiat iaculis. Morbi et dolor
                      in felis viverra efficitur. Integer id laoreet arcu.
                      Mauris turpis nibh, scelerisque sed tristique non,
                      hendrerit in erat. Duis interdum nisl risus, ac ultrices
                      ipsum auctor at. Aliquam faucibus iaculis metus sit amet
                      tincidunt. Vestibulum cursus urna vel nunc imperdiet
                      suscipit. Ut eu augue egestas, porta orci lobortis,
                      pharetra orci. Morbi eu tellus quis nisi tempor accumsan
                      nec eu urna. empor, ullamcorper tortor. Mauris quis
                      fermentum augue. Phasellus ac nisl hendrerit, fringilla
                      enim aliquam, placerat odio. Ut tortor nisi, pellentesque
                      sed nisi at, hendrerit imperdiet turpis. Proin interdum
                      porttitor metus at hendrerit. Proin ipsum nisl, lacinia
                      vitae purus ullamcorper, maximus convallis sem. Sed nec
                      lacinia lorem. Duis arcu metus, cursus non odio quis,
                      tincidunt tempor augue. Donec eget vestibulum risus.
                      Nullam blandit quis est vitae feugiat.
                    </div>
                  </div>
                  <div className="absolute top-[0px] left-[0px] h-full w-full hidden"></div>
                </div>
                <br />
              </div>
              <div>
                <Button className="text-[0.9rem] mt-[5px] p-[10px_20px_10px_20px] cursor-pointer border-none rounded-[6px] dark:text-[#333]" variant={ "secondary" } >
                  Draw &nbsp;<small className="ms-2">(Beta)</small>
                </Button>
              </div>
            </div>
            <div className="px-[50px] py-[0px] flex-1 max-[790px]:px-[0px]">
              <div className="p-[5px_0px_5px_0px]">
                <b>Customizations</b> &nbsp;
                <small>(Optional)</small>
                <p className="text-[0.8rem]">
                  <em>Note: Few changes may reflect only in the generated image and not in the preview</em>
                </p>
              </div>
              <Fieldset contentClass="grid gap-[10px] grid-cols-2 max-[1100px]:grid-cols-1" legend="Handwriting Options">
                <Select label="Handwriting Font" htmlFor="handwriting-font" labelClass="block p-[5px]">
                  <SelectOption label="Homemade Apple"
                    value="'Homemade Apple', cursive"
                    style={ { fontFamily: 'Homemade Apple' } }
                    selected={ true } />
                  <SelectOption label="Kruti-dev(Hindi)"
                    value="Hindi_Font" />
                  <SelectOption label="Liu Jian Mao Cao"
                    value="'Caveat', cursive"
                    style={ { fontFamily: " 'Caveat', cursive", fontSize: "13pt" } } />
                  <SelectOption label="Caveat"
                    style={ { fontFamily: "'Liu Jian Mao Cao'", fontSize: "13pt" } }
                    value="'Liu Jian Mao Cao', cursive" />
                </Select>
                <Input containerClass="mt-[2px]" option={ { accept: ".ttf, .otf" } } label={ <>Upload your handwriting font <small>(Beta)</small>&nbsp;
                  <a
                    className="text-[1.1rem]"
                    title="How to add your own handwriting"
                    href="#how-to-add-handwriting"
                  >
                    &#9432;
                  </a></> } htmlFor="font-file" type="file" />
              </Fieldset>
              <Fieldset contentClass="grid gap-[10px] grid-cols-5  max-[1100px]:grid-cols-3 max-[900px]:grid-cols-2 max-[600px]:grid-cols-1" legend="Page & Text Options">
                <Input containerClass="relative" htmlFor="font-size" label="Font Size" type="number" option={ {
                  id: "font-size",
                  min: "0",
                  step: "0.5",
                  value: "10"
                } } />
                <Select label="Ink Color" htmlFor="ink-color" labelClass="block mb-[3px]">
                  <SelectOption selected={ true } value="#000f55" label="Blue" />
                  <SelectOption value="black" label="Black" />
                  <SelectOption value="#ba3807" label="Red" />
                </Select>
                <Select label="Page Size" htmlFor="page-size" labelClass="block mb-[3px]">
                  <SelectOption selected={ true } value="a4" label="A4 " />
                </Select>
                <Select label="Effects" htmlFor="page-effects" labelClass="block mb-[3px]">
                  <SelectOption selected={ true } value="shadows" label="Shadows" />
                  <SelectOption value="scanner" label="Scanner" />
                  <SelectOption value="no-effect" label="No Effect" />
                </Select>
                <Select label="Resolution" htmlFor="resolution" labelClass="block mb-[3px]">
                  <SelectOption value="0.8" label="Very Low" />
                  <SelectOption value="1" label="Low" />
                  <SelectOption selected={ true } value="2" label="Normal" />
                  <SelectOption value="3" label="High" />
                  <SelectOption value="4" label="Very High" />
                </Select>
              </Fieldset>
              <Fieldset contentClass="grid gap-[10px] grid-cols-3 max-[600px]:grid-cols-1" legend="Spacing Options">
                <Input htmlFor="top-padding" label="Vertical Position" type="number" />
                <Input htmlFor="word-spacing" label="Word Spacing" type="number" option={ { min: "0", max: "100", value: "0" } } />
                <Input htmlFor="letter-spacing" label="Letter Spacing" type="number" option={ { min: "-5", max: "40", value: "0" } } />
              </Fieldset>
              <Fieldset contentClass="grid gap-[10px] grid-cols-3  max-[1100px]:grid-cols-2 max-[600px]:grid-cols-1" legend="Margin & Line Options">
                <CheckBox htmlFor="paper-margin-toggle" ariaLabel="paper margin status" status={ true } checked={ true } label="Paper Margin:" />
                <CheckBox htmlFor="paper-line-toggle" ariaLabel="paper line status" status={ true } checked={ true } label="Paper Lines:" />
                <Input containerClass="mt-[2px]" option={ { accept: ".ttf, .otf" } } label={ " Upload Paper Image as Background" } htmlFor="paper-file" type="file" />
              </Fieldset>
              <hr className="w-[80%] border-[0.3px] border-solid border-[var(--elevation-background)]" />

              <div className="text-center p-[30px_0px]">
                <Button className="text-[0.9rem] mt-[5px] p-[10px_20px_10px_20px] cursor-pointer border-none rounded-[6px] text-[#efefef] dark:text-[#333]"
                >
                  Generate Image
                </Button>
              </div>
            </div>
          </div>
        </form>
      </div >
      <div>
        <h2>Output</h2>
        <div className="text-center w-full p-[30px] whitespace-nowrap overflow-x-auto border-[1px] border-solid border-[var(--elevation-background)]">
          Click "Generate Image" Button to generate new image.
        </div>
        <div className="hidden">
          <Button>Download All Images as PDF</Button>
          <Button>Clear all images</Button>
        </div>
      </div>
    </main >
  );
}
