/**
 * Localized tool pages.
 *
 * Keyword targets were measured with the KD tool in each local market; the
 * score in each comment is that market's difficulty, not the US one:
 *
 *   es home   descargar pines de pinterest ....... KD 12.0  (also: imágenes 17.5)
 *   es video  descargar videos de pinterest ...... KD 35.5  · 50,190/mo
 *   id home   download gambar pinterest .......... KD 14.0
 *   id video  pinterest video download ........... KD 22.7  · 323,990/mo
 *   pt home   baixar imagens do pinterest ........ KD 51.6
 *   pt video  baixar video do pinterest .......... KD 42.3  · 30,220/mo
 *
 * Slugs are written in the language people actually search in — including
 * Indonesian, where the English loanwords "download"/"video" outrank the
 * native "unduh" phrasings, so /id/ keeps the English word order.
 */

import type { Locale } from "@/lib/i18n";
import {
  ADDITIONAL_LOCALE_PAGES,
  ADDITIONAL_LOCALE_PATHS,
  ADDITIONAL_VIDEO_SLUGS,
} from "@/lib/locale-content-additional";
import type { RelatedTool, ToolPageContent } from "@/lib/page-content";

export type PrefixedLocale = Exclude<Locale, "en">;
export type LocalePageKey = "home" | "video";

/** Locale-correct paths, also used to build hreflang alternates. */
export const LOCALE_PATHS: Record<PrefixedLocale, Record<LocalePageKey, string>> = {
  es: { home: "/es/", video: "/es/descargar-videos-de-pinterest/" },
  id: { home: "/id/", video: "/id/pinterest-video-download/" },
  pt: { home: "/pt/", video: "/pt/baixar-video-do-pinterest/" },
  ...ADDITIONAL_LOCALE_PATHS,
};

/** Second path segment of each locale's video page, for [locale]/[slug]. */
export const LOCALE_VIDEO_SLUGS: Record<PrefixedLocale, string> = {
  es: "descargar-videos-de-pinterest",
  id: "pinterest-video-download",
  pt: "baixar-video-do-pinterest",
  ...ADDITIONAL_VIDEO_SLUGS,
};

type ExistingLocale = "es" | "id" | "pt";

function tools(locale: ExistingLocale, self: LocalePageKey): RelatedTool[] {
  const home: RelatedTool = {
    kind: "home",
    href: LOCALE_PATHS[locale].home,
    title: {
      es: "Descargar imágenes de Pinterest",
      id: "Download Gambar Pinterest",
      pt: "Baixar imagens do Pinterest",
    }[locale],
    description: {
      es: "Guarda imágenes y miniaturas de Pinterest en HD",
      id: "Simpan gambar dan thumbnail Pinterest kualitas HD",
      pt: "Salve imagens e miniaturas do Pinterest em HD",
    }[locale],
  };
  const video: RelatedTool = {
    kind: "video",
    href: LOCALE_PATHS[locale].video,
    title: {
      es: "Descargar vídeos de Pinterest",
      id: "Pinterest Video Download",
      pt: "Baixar vídeos do Pinterest",
    }[locale],
    description: {
      es: "Descarga vídeos de Pinterest en calidad HD",
      id: "Download video Pinterest kualitas HD",
      pt: "Baixe vídeos do Pinterest em qualidade HD",
    }[locale],
  };
  return self === "home" ? [video] : [home];
}

const ES_HOME: ToolPageContent = {
  slug: "home",
  locale: "es",
  path: LOCALE_PATHS.es.home,
  lastModified: "2026-12-26",
  videoPath: LOCALE_PATHS.es.video,
  seoTitle: "Descargar Imágenes de Pinterest HD Gratis sin Marca de Agua",
  metaDescription:
    "Guarda fotos y collages de Pinterest en tu móvil. Descarga el original si está disponible o guarda una copia en JPG o PNG. Sin añadir marcas de agua.",
  keywords: ["descargar pines de pinterest", "descargar imagenes de pinterest", "descargar fotos de pinterest"],
  h1: "Descargar imágenes de Pinterest sin marca de agua",
  subtitle:
    "Pega el enlace de un pin público y guarda la foto o el collage completo en tu móvil. Gratis y sin registro.",
  placeholder: "Pega aquí tu enlace de Pinterest...",
  howToTitle: "Cómo descargar imágenes de Pinterest en 3 pasos",
  steps: [
    {
      title: "Busca la imagen en Pinterest",
      description:
        "Abre Pinterest, busca el pin que quieras guardar y toca el botón Compartir para copiar su enlace.",
    },
    {
      title: "Pega el enlace en SavePinner",
      description: "Pega el enlace copiado en el campo de arriba y pulsa el botón Descargar.",
    },
    {
      title: "Descarga la imagen en calidad original",
      description:
        "Elige Original si aparece o selecciona otro tamaño. Para cambiar el formato, busca Guardar una copia en.",
    },
  ],
  sections: [
    {
      heading: "Cómo descargar un collage de Pinterest como una sola imagen",
      body: [
        "Abre el collage publicado y toca Compartir en el diseño completo. Si la vista previa muestra solo un recorte, vuelve al collage y copia su enlace desde el menú principal.",
        "Si ves todo el diseño, descarga el tamaño más grande disponible. Se conserva la composición que publicó Pinterest, incluidas las firmas o marcas que ya aparezcan en ella. No se pueden recuperar borradores privados ni separar las capas.",
      ],
    },
    {
      heading: "Cómo guardar una foto en JPG o PNG",
      body: [
        "Si tu editor no abre un archivo WebP, elige JPG para una foto o PNG para conservar las transparencias. En JPG el fondo transparente queda blanco. El navegador convierte el primer tamaño de la lista, sin ampliar la imagen.",
        "La opción aparece para imágenes fijas compatibles de hasta 12 MB y 12 megapíxeles cuando se conoce el tamaño del archivo. Para conservar los datos originales, usa el botón de descarga sin conversión.",
        "En el iPhone, abre Descargas en Archivos, toca Compartir y elige Guardar imagen. En Android, busca el archivo en Descargas si todavía no aparece en la galería.",
      ],
    },
  ],
  faq: [
    {
      question: "¿Cómo descargar imágenes de Pinterest sin marca de agua?",
      answer:
        "Pega el enlace del pin y elige una imagen. SavePinner no añade ninguna marca de agua. Las que ya están en el diseño se conservan.",
    },
    {
      question: "¿Puedo descargar pines de Pinterest en resolución completa?",
      answer:
        "Sí, cuando Pinterest ofrece el archivo original. Si no aparece, elige el mayor tamaño disponible.",
    },
    {
      question: "¿Funciona en iPhone y Android?",
      answer:
        "Sí, SavePinner funciona en cualquier dispositivo: iPhone, Android, iPad y ordenador. Solo pega el enlace del pin y descarga.",
    },
    {
      question: "¿Es gratis descargar vídeos de Pinterest?",
      answer:
        "Sí, nuestro descargador de vídeos de Pinterest es totalmente gratuito y llega hasta calidad HD, sin necesidad de iniciar sesión.",
      links: [{ text: "descargador de vídeos de Pinterest", href: LOCALE_PATHS.es.video }],
    },
    {
      question: "¿Qué formatos de enlace admite?",
      answer:
        "Puedes pegar un enlace de pinterest.com/pin/, un enlace corto pin.it o un mensaje con un único enlace a un pin público.",
    },
    {
      question: "¿Se pierde calidad al descargar?",
      answer:
        "La descarga directa mantiene el archivo publicado. Al crear una copia JPG se vuelve a comprimir la foto. Una copia PNG conserva los píxeles sin recuperar detalles perdidos.",
    },
  ],
  related: tools("es", "home"),
};

const ES_VIDEO: ToolPageContent = {
  slug: "video",
  locale: "es",
  path: LOCALE_PATHS.es.video,
  lastModified: "2026-12-26",
  videoPath: LOCALE_PATHS.es.video,
  seoTitle: "Descargar Vídeos de Pinterest Gratis — Calidad HD Online",
  metaDescription:
    "Pega un enlace de Pinterest o pin.it, compara las resoluciones y guarda el MP4 en iPhone, Android o PC. Gratis, sin registro ni marcas de agua añadidas.",
  keywords: ["descargar videos de pinterest", "descargar videos de pinterest online", "bajar videos de pinterest"],
  h1: "Descargar vídeos de Pinterest en HD",
  subtitle:
    "Pega el enlace de un pin público para ver los archivos MP4 disponibles. Elige la resolución y descarga gratis, sin registro.",
  placeholder: "Pega aquí el enlace del vídeo de Pinterest...",
  howToTitle: "Cómo descargar vídeos de Pinterest online en 3 pasos",
  steps: [
    {
      title: "Copia el enlace del vídeo",
      description:
        "Abre el vídeo en Pinterest, toca el botón Compartir y elige «Copiar enlace».",
    },
    {
      title: "Pega el enlace aquí",
      description: "Pega el enlace en el campo de arriba y pulsa Descargar para analizarlo.",
    },
    {
      title: "Guarda el vídeo en HD",
      description:
        "Compara las resoluciones y guarda el archivo MP4 en tu móvil u ordenador. SavePinner no añade marcas de agua.",
    },
  ],
  sections: [
    {
      heading: "Dónde encontrar el MP4 después de descargarlo",
      body: [
        "En iPhone o iPad, abre las descargas de Safari y toca el archivo. En el menú Compartir, elige Guardar vídeo para verlo en Fotos. Si ya cerraste Safari, busca Descargas en la app Archivos.",
        "En Android, abre Descargas en Chrome o en la aplicación de archivos. Comprueba que el nombre termina en .mp4. Si ves un JPG, has guardado la portada.",
      ],
    },
    {
      heading: "Qué hacer si solo aparece una imagen",
      body: [
        "Vuelve al pin en el que se reproduce el vídeo y copia su enlace desde Compartir. Un enlace al tablero o a una foto de portada puede llevar a otro contenido.",
        "Algunos vídeos se reproducen por segmentos y no ofrecen un MP4 completo. Si Pinterest no publica un archivo accesible, no aparecerá un botón para descargarlo.",
      ],
    },
  ],
  faq: [
    {
      question: "¿Cómo descargar un vídeo de Pinterest en el móvil?",
      answer:
        "Copia el enlace del vídeo desde la app de Pinterest, vuelve aquí, pégalo y pulsa Descargar. Funciona igual en iPhone y en Android, sin instalar ninguna aplicación.",
    },
    {
      question: "¿En qué calidad se descargan los vídeos?",
      answer:
        "Depende del pin. Compara los píxeles para elegir la resolución o el tamaño en MB para ahorrar datos. Solo aparecen archivos que se han podido verificar.",
    },
    {
      question: "¿Los vídeos llevan marca de agua?",
      answer:
        "No. El archivo se descarga tal cual está en el CDN de Pinterest, sin que añadamos ningún logotipo ni marca de agua.",
    },
    {
      question: "¿También puedo descargar imágenes?",
      answer:
        "Sí, usa nuestro descargador de imágenes de Pinterest para guardar fotos, pines y miniaturas en resolución original.",
      links: [{ text: "descargador de imágenes de Pinterest", href: LOCALE_PATHS.es.home }],
    },
    {
      question: "¿Hay que registrarse o pagar?",
      answer: "No. No hace falta cuenta, ni correo, ni pago. Pega el enlace y descarga.",
    },
    {
      question: "¿Qué pines de vídeo son compatibles?",
      answer:
        "Se admiten pines públicos con un archivo de vídeo accesible. En algunos pines con varias páginas puedes elegir una por separado. Los pines privados o eliminados no se pueden descargar.",
    },
  ],
  related: tools("es", "video"),
};

const ID_HOME: ToolPageContent = {
  slug: "home",
  locale: "id",
  path: LOCALE_PATHS.id.home,
  lastModified: "2026-12-26",
  videoPath: LOCALE_PATHS.id.video,
  seoTitle: "Download Foto Pinterest HD & Gambar Gratis Tanpa Watermark",
  metaDescription:
    "Tempel link Pin, cek ukuran file, lalu simpan foto ke HP tanpa login. Pilih gambar asli jika tersedia. SavePinner tidak menambahkan watermark.",
  keywords: ["download gambar pinterest", "download foto pinterest", "cara download gambar pinterest"],
  h1: "Download Foto dan Gambar Pinterest Gratis",
  subtitle:
    "Tempel link Pin, bandingkan ukuran file, lalu simpan foto ke HP. Tanpa login dan tanpa watermark tambahan.",
  placeholder: "Tempel link Pinterest kamu di sini...",
  howToTitle: "Cara Download Gambar Pinterest dalam 3 Langkah",
  steps: [
    {
      title: "Cari gambarnya di Pinterest",
      description:
        "Buka Pinterest, cari gambar yang mau kamu simpan, lalu ketuk tombol Bagikan untuk menyalin link-nya.",
    },
    {
      title: "Tempel link ke SavePinner",
      description: "Tempel link yang sudah disalin ke kolom di atas, lalu klik tombol Download.",
    },
    {
      title: "Pilih ukuran lalu simpan fotonya",
      description:
        "Pilih Asli kalau tersedia. Kalau tidak, pilih ukuran terbesar yang muncul. Cari file yang tersimpan di folder Unduhan atau Downloads di HP kamu.",
    },
  ],
  sections: [
    {
      heading: "Kenapa gambar Pinterest jadi buram, dan cara download foto Pinterest HD",
      body: [
        "Gambar di beranda Pinterest sering berupa pratinjau kecil. Tangkapan layar hanya menyimpan detail yang sudah terlihat di layar. Buka Pin fotonya, lalu ketuk Bagikan dan Salin link. Kalau pesan yang kamu salin berisi satu link pin.it, kamu bisa langsung menempelkan seluruh pesan.",
        "Untuk menyimpan wallpaper atau membaca tulisan kecil, pilih Asli jika tersedia. Saat kami mengecek satu Pin, foto aslinya berukuran 1.285 × 1.425 piksel, sedangkan versi 564x berukuran 564 × 625 piksel. Foto asli membutuhkan sekitar 261 KB dan versi kecilnya sekitar 76 KB. Hasil tiap Pin bisa berbeda.",
      ],
      bullets: [
        "Asli: versi ukuran asli yang berhasil diperiksa untuk Pin itu.",
        "736x dan 564x: versi lebih kecil, cukup untuk dikirim lewat chat.",
        "Thumbnail (236x): salinan kecil yang bisa disimpan untuk pratinjau.",
        "Watermark yang sudah ditempel kreator di gambarnya tetap ada. SavePinner hanya tidak menambahkan watermark baru.",
      ],
    },
    {
      heading: "Di mana foto tersimpan di Android dan iPhone?",
      body: [
        "Di Android, buka menu Download di browser atau folder Unduhan (Downloads) di aplikasi Files. Kalau foto belum muncul di Galeri, buka filenya dari folder Unduhan.",
        "Di iPhone, buka app File (Files), lalu cari folder Unduhan di iCloud Drive atau Di iPhone Saya, sesuai pengaturan Safari. Untuk menyalinnya ke app Foto, buka file lalu ketuk Bagikan dan pilih Simpan Gambar.",
      ],
    },
  ],
  faq: [
    {
      question: "Bagaimana cara download gambar Pinterest tanpa watermark?",
      answer:
        "Semua gambar yang kamu download lewat SavePinner diambil langsung dari CDN Pinterest, dan kami tidak menambahkan watermark apa pun. Watermark yang sudah ada di gambar dari kreatornya tetap ada.",
    },
    {
      question: "Bisakah download gambar Pinterest dengan resolusi penuh?",
      answer:
        "Pilih Asli kalau file ukuran asli tersedia dan muncul di hasil. Kalau tidak ada, pilih ukuran terbesar yang ditampilkan untuk mendapatkan file terbaik yang bisa diunduh.",
    },
    {
      question: "Apakah bisa dipakai di HP Android dan iPhone?",
      answer:
        "Bisa. Tempel link Pin di browser lalu pilih ukuran foto. Cari file di folder Unduhan di Android atau di app File (Files) di iPhone.",
    },
    {
      question: "Apakah download video Pinterest juga gratis?",
      answer:
        "Gratis. Tool download video Pinterest kami sepenuhnya gratis dengan kualitas HD dan tanpa perlu login.",
      links: [{ text: "Tool download video Pinterest", href: LOCALE_PATHS.id.video }],
    },
    {
      question: "Format link apa saja yang didukung?",
      answer:
        "Kami mendukung link pinterest.com/pin/, link pendek pin.it, dan domain Pinterest dari berbagai negara termasuk pinterest.id.",
    },
    {
      question: "Apakah kualitas gambarnya turun setelah didownload?",
      answer:
        "Tidak. SavePinner tidak mengompres ulang file, jadi kamu mendapat file yang sama persis dengan yang disimpan di CDN Pinterest. Kualitas akhirnya tergantung ukuran yang kamu pilih dan file yang diunggah kreator.",
    },
  ],
  related: tools("id", "home"),
};

const ID_VIDEO: ToolPageContent = {
  slug: "video",
  locale: "id",
  path: LOCALE_PATHS.id.video,
  lastModified: "2026-07-27",
  videoPath: LOCALE_PATHS.id.video,
  seoTitle: "Pinterest Video Download — Simpan Video Pinterest HD Gratis",
  metaDescription:
    "Pinterest video download gratis dengan kualitas HD. Tanpa login, tanpa watermark, tanpa install aplikasi. Bisa di HP Android, iPhone, dan laptop.",
  keywords: ["pinterest video download", "download video pinterest", "cara download video pinterest"],
  h1: "Pinterest Video Download — Simpan Video HD Gratis",
  subtitle:
    "Tempel link video Pinterest mana pun dan download dengan kualitas HD. Tanpa login, tanpa watermark, 100% gratis.",
  placeholder: "Tempel link video Pinterest di sini...",
  howToTitle: "Cara Download Video Pinterest dalam 3 Langkah",
  steps: [
    {
      title: "Salin link videonya",
      description: "Buka video di Pinterest, ketuk tombol Bagikan, lalu pilih “Salin link”.",
    },
    {
      title: "Tempel link di sini",
      description: "Tempel link tadi ke kolom di atas lalu klik Download untuk memprosesnya.",
    },
    {
      title: "Simpan videonya",
      description:
        "Pilih kualitas yang tersedia, lalu simpan file MP4-nya ke HP atau laptop kamu. Tanpa watermark.",
    },
  ],
  faq: [
    {
      question: "Bagaimana cara download video Pinterest di HP?",
      answer:
        "Salin link video dari aplikasi Pinterest, buka halaman ini, tempel link-nya, lalu ketuk Download. Caranya sama di Android maupun iPhone dan tidak perlu install aplikasi apa pun.",
    },
    {
      question: "Kualitas video apa yang bisa didownload?",
      answer:
        "Kami mengambil file MP4 dengan kualitas tertinggi yang disediakan Pinterest untuk video tersebut, biasanya 720p. Versi lain yang disediakan Pinterest berupa streaming terpotong sehingga tidak bisa disimpan sebagai satu file utuh.",
    },
    {
      question: "Apakah videonya ada watermark?",
      answer:
        "Tidak ada. File diambil apa adanya dari CDN Pinterest, kami tidak menambahkan logo atau watermark apa pun.",
    },
    {
      question: "Bisa download gambar juga?",
      answer:
        "Bisa. Pakai tool download gambar Pinterest kami untuk menyimpan foto, pin, dan thumbnail dengan resolusi asli.",
      links: [{ text: "tool download gambar Pinterest", href: LOCALE_PATHS.id.home }],
    },
    {
      question: "Perlu daftar atau bayar?",
      answer: "Tidak perlu. Tanpa akun, tanpa email, tanpa biaya. Tinggal tempel link lalu download.",
    },
    {
      question: "Jenis video pin apa saja yang didukung?",
      answer:
        "Semua pin video publik, termasuk Idea Pin dan Story yang berisi video. Pin privat atau yang sudah dihapus tidak bisa didownload.",
    },
  ],
  related: tools("id", "video"),
};

const PT_HOME: ToolPageContent = {
  slug: "home",
  locale: "pt",
  path: LOCALE_PATHS.pt.home,
  lastModified: "2027-01-01",
  videoPath: LOCALE_PATHS.pt.video,
  seoTitle: "Baixar Imagens do Pinterest Grátis em HD sem Marca d'Água",
  metaDescription:
    "Cole o link do Pin para salvar fotos e colagens do Pinterest em HD, JPG ou PNG no celular ou PC. Grátis, sem login e sem marca d’água extra.",
  keywords: ["baixar imagens do pinterest", "baixar fotos do pinterest", "download de imagens do pinterest"],
  h1: "Baixar imagens do Pinterest sem marca d'água",
  subtitle:
    "Cole o link de um Pin público para baixar a foto ou a colagem completa em alta qualidade, ou salvar uma cópia em JPG ou PNG. Grátis e sem login.",
  placeholder: "Cole aqui o seu link do Pinterest...",
  howToTitle: "Como baixar imagens do Pinterest em 3 passos",
  steps: [
    {
      title: "Encontre a imagem no Pinterest",
      description:
        "Abra o Pinterest, encontre o pin que você quer salvar e toque no botão Compartilhar para copiar o link.",
    },
    {
      title: "Cole o link no SavePinner",
      description: "Cole o link copiado no campo acima e clique no botão Baixar.",
    },
    {
      title: "Escolha o tamanho ou formato",
      description:
        "Toque em Baixar original se a opção aparecer, escolha outro tamanho ou clique em JPG/PNG em Salvar uma cópia em.",
    },
  ],
  sections: [
    {
      heading: "Como baixar a foto do Pinterest com a melhor qualidade disponível",
      body: [
        "A prévia do Pin no feed costuma ser reduzida (236x ou 564x). Para guardar uma foto nítida para papel de parede ou referência, copie o link em Compartilhar e escolha o arquivo original quando ele aparecer. O SavePinner verifica os arquivos disponíveis no CDN antes de exibir os botões.",
        "Se a opção original não aparecer, escolha o maior tamanho da lista. As dimensões variam conforme o arquivo que o criador enviou, e ampliar uma miniatura não recupera detalhes perdidos.",
      ],
      bullets: [
        "Original preserva a resolução máxima publicada para o Pin.",
        "736x e 564x são boas opções para enviar por WhatsApp ou redes sociais.",
        "Miniatura (236x) serve para referências leves.",
        "Marcas d'água inseridas pelo próprio criador continuam na foto; o SavePinner não adiciona nenhuma marca extra.",
      ],
    },
    {
      heading: "Como salvar uma colagem do Pinterest inteira sem marca d'água extra",
      body: [
        "Abra a colagem publicada no Pinterest e copie o link pelo botão Compartilhar do Pin principal. Se a prévia mostrar apenas um recorte ou objeto isolado, você clicou em um item clicável dentro da colagem — volte para a página da colagem completa e copie o link dela.",
        "Quando a prévia exibir a montagem inteira, baixe o arquivo original ou escolha PNG em Salvar uma cópia em para manter bordas transparentes e textos nítidos. Rascunhos privados e pastas secretas não ficam acessíveis por link público.",
      ],
    },
    {
      heading: "Como converter imagem WebP do Pinterest para JPG ou PNG",
      body: [
        "Muitas imagens do Pinterest são entregues em WebP, formato que alguns editores antigos e formulários ainda rejeitam. Depois de resolver o Pin acima, use os botões JPG ou PNG em Salvar uma cópia em: a conversão acontece diretamente no seu navegador, sem reenviar o arquivo.",
        "O formato JPG preenche áreas transparentes com fundo branco e gera arquivos menores para fotos; o PNG preserva a transparência e evita nova compressão com perda. A conversão no navegador aceita imagens estáticas de até 12 MB e 12 megapixels.",
      ],
    },
    {
      heading: "Onde a imagem fica salva no Android e no iPhone",
      body: [
        "No Android (Chrome ou Samsung Internet), a foto vai para a pasta Downloads e normalmente aparece na Galeria ou no Google Fotos em alguns segundos. Se ainda não aparecer, abra o app Files do Google ou Meus Arquivos e confira a pasta Downloads.",
        "No iPhone e no iPad, o Safari salva downloads no app Arquivos, dentro da pasta Downloads. Para levar a foto ao rolo da câmera, abra a imagem em Arquivos, toque no ícone Compartilhar e escolha Salvar Imagem. Lembre-se de baixar apenas conteúdo próprio ou que você tenha permissão para usar.",
      ],
      bullets: [
        "Android: Arquivos / Files do Google → Downloads.",
        "iPhone e iPad: Arquivos → Downloads → Compartilhar → Salvar Imagem.",
        "Links de pastas, perfis ou Pins privados não funcionam — use sempre o link de um único Pin público.",
      ],
    },
  ],
  faq: [
    {
      question: "Como baixar imagens do Pinterest sem marca d'água?",
      answer:
        "Todas as imagens baixadas pelo SavePinner vêm direto do CDN do Pinterest, sem nenhuma marca d'água adicionada por nós. Marcas que o criador colocou na própria imagem continuam nela.",
    },
    {
      question: "Dá para baixar imagens do Pinterest em resolução total?",
      answer:
        "Sim, quando o arquivo original está disponível. Se o SavePinner não conseguir verificar esse arquivo, os botões mostram os outros tamanhos que você pode baixar.",
    },
    {
      question: "Funciona no celular Android e no iPhone?",
      answer:
        "Sim. O SavePinner funciona em qualquer aparelho — Android, iPhone, iPad e computador. É só colar o link do pin e baixar, sem instalar aplicativo.",
    },
    {
      question: "Baixar vídeos do Pinterest também é grátis?",
      answer:
        "Sim. Para baixar vídeo do Pinterest sem marca d'água adicionada pelo SavePinner, cole o link do Pin e escolha um MP4 disponível. Marcas que já fazem parte do vídeo permanecem.",
      links: [{ text: "baixar vídeo do Pinterest", href: LOCALE_PATHS.pt.video }],
    },
    {
      question: "Quais formatos de link são aceitos?",
      answer:
        "Aceitamos links pinterest.com/pin/, links curtos pin.it e os domínios do Pinterest de cada país, incluindo pinterest.com.br.",
    },
    {
      question: "A imagem perde qualidade ao baixar?",
      answer:
        "Não. O SavePinner não recomprime o arquivo: você recebe exatamente o arquivo que o Pinterest guarda no CDN. A qualidade final depende do tamanho escolhido e do que o criador enviou.",
    },
  ],
  related: tools("pt", "home"),
};

const PT_VIDEO: ToolPageContent = {
  slug: "video",
  locale: "pt",
  path: LOCALE_PATHS.pt.video,
  lastModified: "2026-12-26",
  videoPath: LOCALE_PATHS.pt.video,
  seoTitle: "Baixar Vídeo do Pinterest sem Marca d’Água – MP4 Grátis",
  metaDescription:
    "Cole o link do Pin e salve o vídeo em MP4 no Android, iPhone ou PC. Escolha a resolução, sem login nem aplicativo. O SavePinner não adiciona marcas.",
  keywords: ["baixar video do pinterest", "baixar video do pinterest online", "baixar videos do pinterest"],
  h1: "Baixar vídeo do Pinterest sem marca d'água",
  subtitle:
    "Cole o link do Pin para comparar a resolução e o tamanho dos arquivos MP4. Baixe grátis, sem login nem marca adicional.",
  placeholder: "Cole aqui o link do vídeo do Pinterest...",
  howToTitle: "Como baixar vídeo do Pinterest online em 3 passos",
  steps: [
    {
      title: "Copie o link do vídeo",
      description: "Abra o vídeo no Pinterest, toque em Compartilhar e escolha “Copiar link”.",
    },
    {
      title: "Cole o link aqui",
      description: "Cole o link no campo acima e clique em Baixar para processar.",
    },
    {
      title: "Salve o MP4",
      description:
        "Escolha um botão com a indicação MP4. Se aparecerem várias resoluções, escolha a maior para preservar os detalhes.",
    },
  ],
  sections: [
    {
      heading: "O que significa baixar um vídeo sem marca d'água?",
      body: [
        "O SavePinner salva o vídeo do Pin sem acrescentar logotipo ou marca d'água. Textos, assinaturas e marcas que o autor incluiu no vídeo continuam no arquivo.",
        "Para guardar o clipe, escolha o botão com a indicação MP4. Um botão JPG salva uma imagem estática. Se aparecer somente uma foto, abra no Pinterest o Pin em que o vídeo é reproduzido e copie o link pelo menu Compartilhar.",
      ],
    },
    {
      heading: "Qualidade disponível e formato MP4",
      body: [
        "A página mostra os arquivos completos que o Pinterest disponibiliza para aquele Pin, normalmente em MP4. Pode haver várias resoluções ou apenas uma. O SavePinner não aumenta artificialmente a imagem e não transforma uma fonte de baixa resolução em HD ou 4K real.",
        "Alguns Pins são reproduzidos pelo Pinterest como streams HLS ou DASH divididos em muitos segmentos. Quando não existe um arquivo progressivo completo e verificável, o vídeo pode tocar no Pinterest sem oferecer um único MP4 para download.",
      ],
      bullets: [
        "Escolha a maior resolução disponível quando quiser preservar mais detalhes.",
        "Um arquivo em 720p mantém essa resolução depois do download, mesmo numa tela 4K.",
        "O formato e a faixa de áudio permanecem como estão no arquivo fornecido.",
      ],
    },
    {
      heading: "Use o link de um Pin público",
      body: [
        "Abra o vídeo no Pinterest, toque em Compartilhar e escolha Copiar link. Pode colar a mensagem inteira se houver apenas um link do Pin. O navegador separa o endereço do texto antes de enviar a consulta. Links pin.it e endereços regionais funcionam quando levam a um Pin público.",
        "Links de pastas, perfis, resultados de busca ou do feed não identificam um único vídeo. Abra primeiro o Pin desejado e copie o endereço pelo menu de compartilhamento; não é necessário instalar outro aplicativo.",
      ],
    },
    {
      heading: "Onde o vídeo fica salvo no celular",
      body: [
        "No Android, o arquivo normalmente vai para a pasta Downloads, acessível pelo app Arquivos, Files do Google ou Meus Arquivos em aparelhos Samsung. O vídeo também pode aparecer na Galeria depois que o sistema terminar de indexar o novo MP4.",
        "No iPhone e no iPad, o Safari salva o arquivo no app Arquivos, dentro de Downloads no iCloud Drive ou em No Meu iPhone, conforme a configuração do navegador. Para colocar uma cópia no app Fotos, abra o MP4 em Arquivos, toque em Compartilhar e escolha Salvar Vídeo.",
      ],
      bullets: [
        "Android: Arquivos ou Files do Google → Downloads.",
        "Samsung: Meus Arquivos → Armazenamento interno → Download.",
        "iPhone e iPad: Arquivos → Explorar → Downloads.",
      ],
    },
    {
      heading: "Baixar online sem instalar app ou APK",
      body: [
        "Todo o processo acontece no navegador: copie o link do Pin, cole no campo acima e escolha o arquivo disponível. Não é necessário instalar aplicativo, extensão, APK ou programa para computador, e o SavePinner não pede sua senha do Pinterest.",
        "Evite aplicativos distribuídos fora das lojas oficiais apenas para executar esse trabalho. Um site não recebe acesso permanente ao armazenamento ou à sua conta; o navegador salva somente o arquivo que você escolhe baixar.",
      ],
    },
    {
      heading: "Por que o vídeo pode não aparecer",
      body: [
        "Pins excluídos, privados, salvos em pastas secretas ou disponíveis apenas após login não expõem um arquivo público. Em outros casos, o Pinterest mostra uma animação no feed, mas publica somente a imagem de capa ou um stream segmentado sem arquivo completo.",
        "Se o resultado esperado não aparecer, copie o link novamente e abra o mesmo endereço em uma janela anônima sem entrar no Pinterest. Se ele não abrir ou pedir login, repetir o download não pode contornar essa restrição de acesso.",
      ],
      bullets: [
        "Use o endereço de um único Pin público.",
        "Confirme que o vídeo funciona sem uma conta conectada.",
        "Uma imagem de capa não é apresentada como um vídeo inventado.",
      ],
    },
  ],
  faq: [
    {
      question: "Como baixar vídeo do Pinterest no celular?",
      answer:
        "Copie o link do vídeo no aplicativo do Pinterest, volte aqui, cole o link e toque em Baixar. Funciona igual no Android e no iPhone, sem instalar nenhum aplicativo.",
    },
    {
      question: "Em qual qualidade os vídeos são baixados?",
      answer:
        "Mostramos os arquivos MP4 completos que o Pinterest publica para aquele Pin. As opções variam conforme a fonte, e streams HLS ou DASH fragmentados podem não existir como um arquivo único.",
    },
    {
      question: "Os vídeos vêm com marca d'água?",
      answer:
        "O SavePinner não adiciona marca d'água. Se o criador colocou um logotipo ou texto dentro do vídeo original, ele continuará no arquivo.",
    },
    {
      question: "Também dá para baixar imagens?",
      answer:
        "Sim, use nosso baixador de imagens do Pinterest para salvar fotos, pins e miniaturas na resolução original.",
      links: [{ text: "baixador de imagens do Pinterest", href: LOCALE_PATHS.pt.home }],
    },
    {
      question: "Precisa se cadastrar ou pagar?",
      answer: "Não. Sem conta, sem e-mail e sem custo. É só colar o link e baixar.",
    },
    {
      question: "Onde encontro o vídeo depois de baixar?",
      answer:
        "No Android, procure na pasta Downloads pelo app Arquivos. No iPhone ou iPad, abra Arquivos e entre em Downloads; depois use Compartilhar e Salvar Vídeo se quiser copiar o MP4 para o app Fotos.",
    },
    {
      question: "Quais pins de vídeo são compatíveis?",
      answer:
        "O Pin precisa ser público e oferecer um arquivo de vídeo que o SavePinner consiga verificar. Pins privados ou excluídos não podem ser baixados.",
    },
  ],
  related: tools("pt", "video"),
};

export const LOCALE_PAGES: Record<PrefixedLocale, Record<LocalePageKey, ToolPageContent>> = {
  es: { home: ES_HOME, video: ES_VIDEO },
  id: { home: ID_HOME, video: ID_VIDEO },
  pt: { home: PT_HOME, video: PT_VIDEO },
  ...ADDITIONAL_LOCALE_PAGES,
};
