const split = (text: string) => text.trim().split(/\s+/);

/** Countries with a name of one word. */
export const COUNTRIES = split(`
  afghanistan albania algeria andorra angola argentina armenia australia austria azerbaijan bahamas
  bahrain bangladesh barbados belarus belgium belize benin bhutan bolivia botswana brazil brunei
  bulgaria burundi cambodia cameroon canada chad chile china colombia croatia cuba cyprus denmark
  djibouti dominica ecuador egypt eritrea estonia ethiopia fiji finland france gabon gambia georgia
  germany ghana greece grenada guatemala guinea guyana haiti honduras hungary iceland india indonesia
  iran iraq ireland israel italy jamaica japan jordan kazakhstan kenya kiribati kuwait kyrgyzstan laos
  latvia lebanon lesotho liberia libya liechtenstein lithuania luxembourg madagascar malawi malaysia
  maldives mali malta mauritania mauritius mexico micronesia moldova monaco mongolia montenegro morocco
  mozambique myanmar namibia nauru nepal netherlands nicaragua niger nigeria norway oman pakistan palau
  panama paraguay peru philippines poland portugal qatar romania russia rwanda samoa senegal serbia
  seychelles singapore slovakia slovenia somalia spain sudan suriname sweden switzerland syria
  tajikistan tanzania thailand togo tonga tunisia turkey turkmenistan tuvalu uganda ukraine uruguay
  uzbekistan vanuatu venezuela vietnam yemen zambia zimbabwe
`);

export const DINOSAURS = split(`
  stegosaurus brontosaurus allosaurus ankylosaurus spinosaurus brachiosaurus megalosaurus apatosaurus
  plateosaurus edmontosaurus kentrosaurus tyrannosaurus baryonyx iguanodon triceratops diplodocus
`);

export const REGIONS = split(`
  bavaria saxony andalusia lombardy scotland catalonia moravia silesia transylvania dalmatia galicia
  pomerania thuringia sardinia lapland carinthia styria bohemia
`);
