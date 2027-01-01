// Marks the page with `data-season="winter"` while it is winter where the
// visitor is: December and January, or June and July south of the equator.
// WinterMark.astro inlines this file. The place is read from the name of the
// time zone, and an unknown one counts as north.
{
  // The IANA zones south of the equator. The last line holds the former
  // names that browsers report for some of them.
  const SOUTHERN_ZONES = `
    Africa/Blantyre Africa/Brazzaville Africa/Bujumbura Africa/Dar_es_Salaam Africa/Gaborone
    Africa/Harare Africa/Johannesburg Africa/Kigali Africa/Kinshasa Africa/Luanda
    Africa/Lubumbashi Africa/Lusaka Africa/Maputo Africa/Maseru Africa/Mbabane Africa/Nairobi
    Africa/Windhoek America/Araguaina America/Argentina/Buenos_Aires
    America/Argentina/Catamarca America/Argentina/Cordoba America/Argentina/Jujuy
    America/Argentina/La_Rioja America/Argentina/Mendoza America/Argentina/Rio_Gallegos
    America/Argentina/Salta America/Argentina/San_Juan America/Argentina/San_Luis
    America/Argentina/Tucuman America/Argentina/Ushuaia America/Asuncion America/Bahia
    America/Belem America/Campo_Grande America/Coyhaique America/Cuiaba America/Eirunepe
    America/Fortaleza America/Guayaquil America/La_Paz America/Lima America/Maceio
    America/Manaus America/Montevideo America/Noronha America/Porto_Velho America/Punta_Arenas
    America/Recife America/Rio_Branco America/Santarem America/Santiago America/Sao_Paulo
    Antarctica/Casey Antarctica/Davis Antarctica/DumontDUrville Antarctica/Macquarie
    Antarctica/Mawson Antarctica/McMurdo Antarctica/Palmer Antarctica/Rothera Antarctica/Syowa
    Antarctica/Troll Antarctica/Vostok Asia/Dili Asia/Jakarta Asia/Jayapura Asia/Makassar
    Asia/Pontianak Atlantic/South_Georgia Atlantic/St_Helena Atlantic/Stanley
    Australia/Adelaide Australia/Brisbane Australia/Broken_Hill Australia/Darwin
    Australia/Eucla Australia/Hobart Australia/Lindeman Australia/Lord_Howe
    Australia/Melbourne Australia/Perth Australia/Sydney Indian/Antananarivo Indian/Chagos
    Indian/Christmas Indian/Cocos Indian/Comoro Indian/Kerguelen Indian/Mahe Indian/Mauritius
    Indian/Mayotte Indian/Reunion Pacific/Apia Pacific/Auckland Pacific/Bougainville
    Pacific/Chatham Pacific/Easter Pacific/Efate Pacific/Fakaofo Pacific/Fiji Pacific/Funafuti
    Pacific/Galapagos Pacific/Gambier Pacific/Guadalcanal Pacific/Kanton Pacific/Marquesas
    Pacific/Nauru Pacific/Niue Pacific/Norfolk Pacific/Noumea Pacific/Pago_Pago
    Pacific/Pitcairn Pacific/Port_Moresby Pacific/Rarotonga Pacific/Tahiti Pacific/Tongatapu
    Pacific/Wallis
    America/Buenos_Aires America/Catamarca America/Cordoba America/Jujuy America/Mendoza
    Pacific/Enderbury
  `
    .trim()
    .split(/\s+/);
  try {
    const zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    const south = SOUTHERN_ZONES.includes(zone);
    // getMonth counts from 0.
    const winterMonths = south ? [5, 6] : [11, 0];
    if (winterMonths.includes(new Date().getMonth())) {
      document.documentElement.dataset.season = "winter";
    }
  } catch {
    // The snow is decoration: a browser that cannot tell its zone shows none.
  }
}
