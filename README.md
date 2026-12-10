# Mani uzdevumi — ToDo lietotne ar React

WADT · Laboratorijas darbs Nr. 2 · **10. variants: Uzdevumu saraksta (ToDo) lietotne**

![Lietotnes ekrānuzņēmums](docs/screenshot.jpg)

## Projekta pase

| Students | Nosaukums | Apraksts | Ietvars | GitHub |
|---|---|---|---|---|
| Alberts Malinins | Mani uzdevumi (ToDo) | Uzdevumu pārvaldības lietotne: pievienot, skatīt, atzīmēt kā izpildītu, labot un dzēst uzdevumus. Ir prioritātes, filtri, progresa josla un animācijas, un saraksts saglabājas pārlūkā. | React 19 + Vite | https://github.com/streblam/wadt-lab2-todo |

## Funkcijas

**Pamatprasības:**
- **Pievienot** jaunu uzdevumu (poga "Pievienot" zem ievades lauka vai taustiņš Enter).
- **Skatīt** visus uzdevumus sarakstā.
- **Dzēst** uzdevumu no saraksta.

**Papildu iespējas:**
- Atzīmēt uzdevumu kā izpildītu un atcelt atzīmi.
- Labot uzdevuma tekstu: dubultklikšķis vai zīmulīša poga. Enter saglabā, Escape atceļ.
- Prioritāte (augsta / vidēja / zema): pievienojot to izvēlas ar krāsainām pogām zem ievades lauka, sarakstā to rāda krāsains marķieris.
- Filtri "Visi / Aktīvie / Izpildītie" ar skaitītājiem un poga "Notīrīt izpildītos".
- Kārtošana ar kolonnu virsrakstiem virs saraksta: "Izpilde" (ķeksītis), "Uzdevums" un "Prioritāte". Pirmais klikšķis kārto augoši (neizpildītie vispirms / A–Z latviešu secībā / augstākā prioritāte vispirms), otrais — dilstoši, trešais atgriež sākotnējo secību (jaunākie augšā). Bultiņa rāda virzienu, un izvēle saglabājas pārlūkā.
- Progresa josla, kas rāda izpildīto daļu procentos.
- Saglabāšana `localStorage`, lai saraksts nepazūd pēc lapas pārlādes.
- Gaišais un tumšais režīms pēc sistēmas iestatījuma, pielāgots arī telefoniem.

## Dinamiskie elementi

| Elements | Kas notiek |
|---|---|
| Lapas ielāde | Kartīte uzpeld, saraksta elementi parādās pēc kārtas ar nelielu nobīdi. |
| Jauns uzdevums | Elements ieslīd saraksta augšā. |
| Dzēšana | Elements aizslīd pa labi, izgaist, un saraksts vienmērīgi sakļaujas. |
| Izpildīts | Rūtiņa "palec", parādās animēts ķeksītis, teksts tiek pārsvītrots un kļūst pelēks. |
| Tukšs ievades lauks | Lauks nodreb, un zem tā parādās kļūdas paziņojums. |
| Progresa josla | Josla plūstoši mainās; kad viss izpildīts, parādās uzraksts "Viss izdarīts!". |
| Kārtošanas maiņa | Aktīvā kolonna iekrāsojas un bultiņa rāda virzienu; saraksts parādās jaunajā secībā ar to pašu pakāpenisko ieslīdēšanu kā lapas ielādē. |
| Pogas | Hover krāsas un "piespiešanas" efekts. |

Ja sistēmā ieslēgts `prefers-reduced-motion`, animācijas tiek izslēgtas.

## Palaišana lokāli

Nepieciešams Node.js 20 vai jaunāks.

```bash
npm install
npm run dev
```

Pēc tam atver http://localhost:5173.

Citas komandas:

```bash
npm test          # 22 automātiskie testi (Vitest + Testing Library)
npm run lint      # koda pārbaude (oxlint)
npm run build     # produkcijas būvējums mapē dist/
```

## Projekta struktūra

```
src/
├── App.jsx                 # galvenā komponente: filtri, saraksts, tukšie stāvokļi
├── App.css                 # komponenšu stili un animācijas
├── index.css               # krāsu mainīgie, gaišais/tumšais režīms
├── todoReducer.js          # stāvokļa loģika (add, toggle, edit, delete, clearCompleted) un kārtošana
├── hooks/useTodos.js       # useReducer + saglabāšana localStorage
├── hooks/useSort.js        # izvēlētais kārtošanas veids, saglabāts localStorage
├── components/
│   ├── TodoForm.jsx        # jauna uzdevuma forma: ievade, prioritātes pogas, validācija
│   ├── TodoItem.jsx        # viens uzdevums: atzīme, labošana, dzēšanas animācija
│   ├── FilterBar.jsx       # filtri un "Notīrīt izpildītos"
│   ├── SortHeader.jsx      # kolonnu virsraksti kārtošanai
│   ├── ProgressBar.jsx     # progresa josla
│   └── Icons.jsx           # SVG ikonas
└── test/                   # Vitest testi
```

## Atkļūdošana (4. solis)

Izstrādes laikā atrastās un izlabotās kļūdas:

1. **Datums ar lielo burtu katram vārdam.** CSS `text-transform: capitalize` rādīja "10. Decembris". Latviešu valodā mēnesi raksta ar mazo burtu, tāpēc tagad JavaScript pārveido tikai pirmo burtu: "Ceturtdiena, 10. decembris".
2. **Escape labošanas laikā tomēr saglabāja tekstu.** Nospiežot Escape, ievades lauks pazūd, un pārlūks var izsaukt `blur`, kas saglabāja izmaiņas. Pievienots karodziņš `cancelEditRef`, kas atcelšanas gadījumā saglabāšanu izlaiž.
3. **Dzēšanas rezerves taimeris varēja sākties no jauna.** Efekts bez atkarību saraksta pārstartēja taimeri pēc katras renderēšanas. Tagad efekts ir atkarīgs tikai no `leaving` stāvokļa, un funkcija tiek nodota caur `ref`.
4. **Lint brīdinājums `react(refs)`.** Ref vērtība tika mainīta renderēšanas laikā. Piešķiršana pārvietota uz `useEffect`.
5. **Bojāti dati `localStorage`.** Ja krātuvē ir nederīgs JSON vai nepareizas struktūras ieraksti, lietotne nesalūst: nederīgos ierakstus tā izfiltrē. Par to ir atsevišķs tests.

## Izmantotie materiāli

- Ideja no uzdevumā ieteiktā raksta "Build a simple todo app using React" (Towards Data Science). Kods šajā repozitorijā ir rakstīts no jauna.
- [React dokumentācija](https://react.dev), [Vite](https://vite.dev).
