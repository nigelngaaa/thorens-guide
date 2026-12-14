/* Thorens AU range guide data. RRP = AUD inc. GST, CY27 (column L of Thorens-AU-NZ-CY27-v2.xlsx). */
window.THORENS = {
  turntableRanges: [
    {
      id: "new-reference",
      name: "New Reference",
      kicker: "The flagship",
      intro:
        "The best record player Thorens has ever made. Developed with vibration-control specialist Seismion, New Reference uses an active isolation system that senses and cancels vibration in real time, a hydrodynamic disc bearing and a quartz-referenced three-phase motor. It is built to carry up to three tonearms of 9, 10 or 12 inches.",
      models: [
        {
          name: "New Reference",
          img: "img/new-reference.jpg",
          tagline: "Active vibration isolation with Seismion sky-hook damping",
          features: [
            "Active isolation with piezoelectric sensors",
            "Sky-hook damping, up to 100× more effective than air suspension",
            "Hydrodynamic disc bearing, precision belt drive",
            "3-phase synchronous motor, quartz control with double oscillator",
            "Up to 3 tonearm bases: 9\", 10\" or 12\""
          ],
          variants: [
            { finish: "Green / gold", sku: "6624204440" },
            { finish: "Silver / black", sku: "6624204441" }
          ],
          rrp: 399999, nzd: 514999
        }
      ]
    },
    {
      id: "automatic",
      name: "Automatic",
      kicker: "Press play and relax",
      intro:
        "For listeners who want vinyl without fuss. The fully automatic mechanism lowers the arm, plays the side and returns the arm at the end, while the built-in phono stage lets it plug straight into any amplifier, powered speaker or soundbar input.",
      models: [
        {
          name: "TD 102 A",
          img: "img/td102a.jpg",
          tagline: "Fully automatic belt drive with built-in phono stage",
          features: [
            "Fully automatic start, play and return",
            "TP 72 carbon tonearm",
            "Audio-Technica AT-VM95E fitted",
            "Switchable built-in MM phono stage",
            "12\" die-cast aluminium platter"
          ],
          variants: [
            { finish: "Black high gloss", sku: "6624204322" },
            { finish: "Walnut high gloss", sku: "6624204323" }
          ],
          rrp: 1299, nzd: 1699
        }
      ]
    },
    {
      id: "midrange",
      name: "Midrange",
      kicker: "Plug-and-play belt drive",
      intro:
        "Manual belt-drive turntables that come ready to play, with a cartridge fitted and a switchable phono stage. The TD 201 is the simplest way into Thorens; the TD 204 adds a proper 9-inch J-shaped arm with an SME-type headshell, so customers can upgrade the cartridge later.",
      models: [
        {
          name: "TD 201",
          img: "img/td201.jpg",
          tagline: "The easy way into Thorens",
          features: [
            "Manual operation, belt drive",
            "TP 71 arm with detachable headshell",
            "Audio-Technica AT 3600 fitted",
            "Switchable built-in MM phono stage",
            "Aluminium platter with damping ring"
          ],
          variants: [{ finish: "Black high gloss", sku: "6624204116" }],
          rrp: 899, nzd: 1149
        },
        {
          name: "TD 204",
          img: "img/td204.jpg",
          tagline: "Great sound today, upgrade potential for tomorrow",
          features: [
            "Manual operation, belt drive",
            "TP 120 9\" J-shape arm, SME-type headshell",
            "Audio-Technica AT95E fitted",
            "Switchable built-in MM phono stage",
            "Die-cast aluminium platter"
          ],
          variants: [
            { finish: "Black high gloss", sku: "6624204402" },
            { finish: "Walnut high gloss", sku: "6624204403" }
          ],
          rrp: 1399, nzd: 1799
        }
      ]
    },
    {
      id: "direct-drive",
      name: "Direct Drive",
      kicker: "Speed stability, step by step",
      intro:
        "Direct drive puts the platter on the motor itself, so speed is locked and start-up is instant. The range climbs from the convenient TD 402 DD to the audiophile TD 403 DD, the EISA award-winning TD 404 DD, and the TD 124 DD, a modern take on the 1957 broadcast-studio legend.",
      models: [
        {
          name: "TD 402 DD",
          img: "img/td402.jpg",
          tagline: "Direct drive, auto start and stop, ready to play",
          features: [
            "Auto start and auto stop",
            "TP 72 carbon tonearm, detachable headshell",
            "Audio-Technica AT-VM95E fitted",
            "Switchable built-in MM phono stage",
            "Acrylic dust cover included"
          ],
          variants: [
            { finish: "Black high gloss", sku: "6624204177" },
            { finish: "Walnut high gloss", sku: "6624204178" },
            { finish: "Oak matt", sku: "6624204546" }
          ],
          rrp: 1599, nzd: 2099
        },
        {
          name: "TD 403 DD",
          img: "img/td403.jpg",
          tagline: "Plug-and-play convenience, audiophile engineering",
          features: [
            "Manual operation, direct drive",
            "TP 150 arm, SME headshell, VTA and azimuth adjust",
            "Ortofon 2M Blue fitted",
            "1.4 kg, 22 mm die-cast aluminium platter",
            "No built-in phono stage: pair with a Thorens MM-008"
          ],
          variants: [
            { finish: "Black high gloss", sku: "6624204346" },
            { finish: "Walnut high gloss", sku: "6624204347" },
            { finish: "Oak matt", sku: "6624204549" }
          ],
          rrp: 2499, nzd: 3199
        },
        {
          name: "TD 404 DD",
          img: "img/td404.jpg",
          badge: "EISA Award 2026–2027",
          tagline: "TD 124 DNA in a modern high-end direct drive",
          features: [
            "TP 160 knife-edge tonearm",
            "Electronic arm lift with auto stop",
            "33⅓, 45 and 78 rpm, strobe with pitch control",
            "RCA and balanced XLR outputs",
            "Optional TPN 124 linear power supply upgrade"
          ],
          variants: [
            { finish: "Black high gloss", sku: "6624204529" },
            { finish: "Walnut high gloss", sku: "6624204530" },
            { finish: "Oak matt", sku: "6624204531" }
          ],
          rrp: 8199, nzd: 10499
        },
        {
          name: "TD 124 DD",
          wide: true,
          tagline: "The 1957 studio icon, re-engineered with high-precision direct drive",
          editions: [
            {
              name: "TD 124 DD",
              img: "img/td124.jpg",
              features: [
                "High-precision direct drive, 3.5 kg platter",
                "TP 124 9\" tonearm with patented electric lift",
                "Extra counterweight for the SPU TD 124 cartridge",
                "RCA and balanced XLR outputs, external power supply"
              ],
              variants: [{ finish: "Standard", sku: "6624204241" }],
              rrp: 14499, nzd: 18499
            },
            {
              name: "TD 124 DD Exclusive",
              img: "img/td124ex.jpg",
              features: [
                "12\" TP 124 tonearm with pure-silver internal wiring",
                "5 mm pure copper platter top",
                "TPN 124 linear power supply included",
                "Designed around the EMT Tondose 124 Exclusive (sold separately)"
              ],
              variants: [{ finish: "Walnut high gloss", sku: "6624204543" }],
              rrp: 21999, nzd: 28499
            }
          ]
        }
      ]
    },
    {
      id: "subchassis",
      name: "Subchassis",
      kicker: "The classic Thorens sound",
      intro:
        "Thorens introduced the sprung subchassis with the TD 150 in 1965. The platter and arm float on three conical springs, isolated from the motor, plinth and room. The TD 1500 brings the design within reach; the TD 1600 and TD 1601 add the TP 160 knife-edge arm, a 4.2 kg platter and the TPN 1600 linear power supply.",
      models: [
        {
          name: "TD 1500",
          img: "img/td1500.jpg",
          tagline: "Tribute to the TD 150, built for today",
          features: [
            "Suspended subchassis on three conical springs",
            "Encoder-controlled DC motor, belt drive",
            "TP 150 arm, SME headshell",
            "Ortofon 2M Bronze fitted",
            "RCA and balanced XLR outputs"
          ],
          variants: [
            { finish: "Black high gloss", sku: "6624204348" },
            { finish: "Walnut high gloss", sku: "6624204349" }
          ],
          rrp: 3599, nzd: 4699
        },
        {
          name: "TD 1600 with TP 160",
          img: "img/td1600.jpg",
          tagline: "The art of the subchassis, refined",
          features: [
            "Subchassis with tensioned-wire lateral control",
            "TP 160 knife-edge tonearm by Helmut Thiele",
            "Two-part 4.2 kg aluminium platter",
            "TPN 1600 external linear power supply",
            "True balanced XLR and RCA outputs"
          ],
          variants: [
            { finish: "Black high gloss", sku: "6624204426" },
            { finish: "Walnut high gloss", sku: "6624204427" },
            { finish: "Oak matt", sku: "6624204558", isNew: true }
          ],
          rrp: 6399, nzd: 8299
        },
        {
          name: "TD 1601 with TP 160",
          img: "img/td1601.jpg",
          tagline: "TD 1600 plus electric lift and auto stop",
          features: [
            "Everything in the TD 1600",
            "Patented electric tonearm lift",
            "Touchless auto stop at end of side",
            "TPN 1600 external linear power supply",
            "True balanced XLR and RCA outputs"
          ],
          variants: [
            { finish: "Black high gloss", sku: "6624204424" },
            { finish: "Walnut high gloss", sku: "6624204425" },
            { finish: "Oak matt", sku: "6624204559", isNew: true }
          ],
          rrp: 7299, nzd: 9399
        }
      ]
    }
  ],

  /* Comparison table (Thorens datasheets / product pages) */
  compareRows: [
    ["Range", "range"],
    ["RRP (inc. GST)", "rrp"],
    ["Operation", "op"],
    ["Drive", "drive"],
    ["Motor", "motor"],
    ["Speeds (rpm)", "speeds"],
    ["Platter", "platter"],
    ["Tonearm", "arm"],
    ["Cartridge fitted", "cart"],
    ["Built-in phono stage", "phono"],
    ["Outputs", "out"],
    ["Power supply", "psu"],
    ["Finishes", "fin"],
    ["Size W × H × D", "dim"],
    ["Weight", "wt"]
  ],
  compare: [
    { model: "New Reference", range: "New Reference", rrp: 399999, nzd: 514999, op: "Manual", drive: "Precision belt, hydrodynamic disc bearing", motor: "3-phase synchronous, quartz control", speeds: "33⅓", platter: "Actively isolated (Seismion)", arm: "Up to 3 bases: 9\", 10\", 12\"", cart: "Configured to order", phono: "No", out: "—", psu: "—", fin: "Green/gold, silver/black", dim: "—", wt: "—" },
    { model: "TD 102 A", range: "Automatic", rrp: 1299, nzd: 1699, op: "Fully automatic", drive: "Internal belt", motor: "Electronically controlled DC", speeds: "33⅓, 45", platter: "12\" die-cast aluminium", arm: "TP 72 carbon", cart: "AT-VM95E", phono: "Yes (switchable MM)", out: "RCA", psu: "12 V DC adaptor", fin: "Black, walnut", dim: "420 × 141 × 360 mm", wt: "5.4 kg" },
    { model: "TD 201", range: "Midrange", rrp: 899, nzd: 1149, op: "Manual", drive: "Internal belt", motor: "DC", speeds: "33⅓, 45", platter: "Aluminium, damping ring", arm: "TP 71, detachable headshell", cart: "AT 3600", phono: "Yes (switchable MM)", out: "RCA", psu: "12 V DC adaptor", fin: "Black", dim: "420 × 121 × 355 mm", wt: "3.9 kg" },
    { model: "TD 204", range: "Midrange", rrp: 1399, nzd: 1799, op: "Manual", drive: "Belt", motor: "DC", speeds: "33⅓, 45", platter: "Die-cast aluminium, damping ring", arm: "TP 120 9\" J-shape, SME headshell", cart: "AT95E", phono: "Yes (switchable MM)", out: "RCA", psu: "12 V DC adaptor", fin: "Black, walnut", dim: "420 × 145 × 360 mm", wt: "4.2 kg" },
    { model: "TD 402 DD", range: "Direct Drive", rrp: 1599, nzd: 2099, op: "Auto start / auto stop", drive: "Direct drive", motor: "DC", speeds: "33⅓, 45", platter: "Damped aluminium", arm: "TP 72 carbon, detachable headshell", cart: "AT-VM95E", phono: "Yes (switchable MM)", out: "RCA", psu: "24 V DC external", fin: "Black, walnut, oak matt", dim: "420 × 141 × 360 mm", wt: "5.8 kg" },
    { model: "TD 403 DD", range: "Direct Drive", rrp: 2499, nzd: 3199, op: "Manual", drive: "Direct drive", motor: "24 V DC", speeds: "33⅓, 45", platter: "12\" 1.4 kg die-cast, 22 mm", arm: "TP 150, SME headshell", cart: "Ortofon 2M Blue", phono: "No", out: "RCA", psu: "24 V DC external", fin: "Black, walnut, oak matt", dim: "420 × 136 × 360 mm", wt: "7.2 kg" },
    { model: "TD 404 DD", range: "Direct Drive", rrp: 8199, nzd: 10499, op: "Manual, electronic lift, auto stop", drive: "Direct drive", motor: "Fully electronically controlled DC", speeds: "33⅓, 45, 78", platter: "12\" 3.7 kg aluminium/rubber sandwich", arm: "TP 160 knife-edge", cart: "None (dealer choice)", phono: "No", out: "RCA + balanced XLR", psu: "24 V DC (TPN 124 optional)", fin: "Black, walnut, oak matt", dim: "450 × 155 × 368 mm", wt: "12.5 kg" },
    { model: "TD 124 DD", range: "Direct Drive", rrp: 14499, nzd: 18499, op: "Manual, electric lift", drive: "High-precision direct drive", motor: "DC", speeds: "33⅓, 45", platter: "3.5 kg aluminium", arm: "TP 124 9\"", cart: "None (SPU TD 124 optional)", phono: "No", out: "RCA + balanced XLR", psu: "External power supply", fin: "Standard", dim: "425 × 185 × 350 mm", wt: "11.5 kg (excl. PSU)" },
    { model: "TD 124 DD Exclusive", range: "Direct Drive", rrp: 21999, nzd: 28499, op: "Manual, electric lift", drive: "Direct drive", motor: "Fully electronically controlled DC", speeds: "33⅓, 45", platter: "3.5 kg aluminium + 5 mm copper", arm: "TP 124 12\", pure-silver wiring", cart: "None (EMT Tondose 124 optional)", phono: "No", out: "RCA + balanced XLR", psu: "TPN 124 linear (included)", fin: "Walnut high gloss", dim: "510 × 190 × 352 mm", wt: "15 kg (excl. PSU)" },
    { model: "TD 1500", range: "Subchassis", rrp: 3599, nzd: 4699, op: "Manual", drive: "Belt, sprung subchassis", motor: "Encoder-controlled DC", speeds: "33⅓, 45", platter: "12\" 1.4 kg die-cast, 22 mm", arm: "TP 150, SME headshell", cart: "Ortofon 2M Bronze", phono: "No", out: "RCA + balanced XLR", psu: "12 V external", fin: "Black, walnut", dim: "420 × 161 × 360 mm", wt: "7.9 kg" },
    { model: "TD 1600", range: "Subchassis", rrp: 6399, nzd: 8299, op: "Manual", drive: "Belt, sprung subchassis", motor: "Electronically controlled AC synchronous", speeds: "33⅓, 45", platter: "12\" 4.2 kg two-part aluminium", arm: "TP 160 knife-edge", cart: "None (TAS 1600 suggested)", phono: "No", out: "RCA + balanced XLR", psu: "TPN 1600 linear, toroidal", fin: "Black, walnut, oak matt", dim: "454 × 180 × 369 mm", wt: "11 kg" },
    { model: "TD 1601", range: "Subchassis", rrp: 7299, nzd: 9399, op: "Manual, electric lift, auto stop", drive: "Belt, sprung subchassis", motor: "Electronically controlled AC synchronous", speeds: "33⅓, 45", platter: "12\" 4.2 kg two-part aluminium", arm: "TP 160 knife-edge", cart: "None (TAS 1600 suggested)", phono: "No", out: "RCA + balanced XLR", psu: "TPN 1600 linear, toroidal", fin: "Black, walnut, oak matt", dim: "454 × 180 × 369 mm", wt: "11 kg" }
  ],

  tonearms: {
    intro:
      "Thorens' own 9-inch tonearm, as fitted to the TD 1600, TD 1601 and TD 404 DD, available separately for upgrades and custom builds.",
    models: [
      {
        name: "TP 160 9\" (OEM II)",
        img: "img/tp160.jpg",
        tagline: "Knife-edge tonearm with magnetic lateral guidance",
        features: [
          "Designed by Helmut Thiele",
          "Knife-edge vertical bearing, self-centring with magnets",
          "SME-type headshell; also takes integrated cartridges such as SPU",
          "Lockable fine-thread VTA, rotatable headshell for azimuth",
          "Effective length 232.8 mm, mounting distance 215 mm",
          "Baerwald / Löfgren A geometry, 5-pin DIN output"
        ],
        variants: [{ finish: "", sku: "6624204447" }],
        rrp: 3399, nzd: 4399
      }
    ]
  },

  cartridges: {
    intro:
      "Moving coil cartridges matched to specific Thorens turntables. The TAS models are made in Japan; the SPU TD 124 is developed with Ortofon; the Tondose 124 Exclusive comes from EMT Tontechnik in Switzerland. All are low-output MC designs and need an MC-capable phono stage such as the MM-008 or MC 1600.",
    models: [
      {
        name: "TAS 1500",
        img: "img/tas1500.jpg",
        tagline: "Low-output MC matched to the TD 1500, TD 403 DD and TP 150",
        features: [
          "Solid boron cantilever",
          "Microlinear diamond stylus",
          "0.4 mV output, 12 Ω (load > 100 Ω)",
          "Made in Japan, 8.2 g"
        ],
        variants: [{ finish: "", sku: "6624204370" }],
        rrp: 1399, nzd: 1799
      },
      {
        name: "TAS 1600",
        img: "img/tas1600.png",
        tagline: "Low-output MC developed for the TD 1600 and TD 1601",
        features: [
          "Solid boron cantilever",
          "Special Line Contact diamond stylus",
          "0.4 mV output, 12 Ω (load > 100 Ω)",
          "Resonance-optimised aluminium body, made in Japan"
        ],
        variants: [{ finish: "", sku: "6624204258" }],
        rrp: 2099, nzd: 2699
      },
      {
        name: "SPU TD 124",
        img: "img/spu124.jpg",
        tagline: "The classic Ortofon SPU, refined for the TD 124 DD",
        features: [
          "Developed jointly by Thorens and Ortofon",
          "Revised generator, 0.5 mV output",
          "Nude elliptical diamond stylus",
          "Integrated headshell, 30 g"
        ],
        variants: [{ finish: "", sku: "6624204315" }],
        rrp: 3599, nzd: 4699
      },
      {
        name: "EMT x Thorens Tondose 124 Exclusive",
        img: "img/emt.png",
        tagline: "Broadcast heritage, optimised for the 12\" TP 124",
        features: [
          "Ruby cantilever, Gyger stylus",
          "Pure gold coil wire",
          "0.7 mV output, 12 Ω",
          "SME connector, champagne finish"
        ],
        variants: [{ finish: "", sku: "6624204542" }],
        rrp: 9199, nzd: 11999
      }
    ]
  },

  phono: {
    intro:
      "From a compact MM stage for a first system to a fully balanced dual-mono reference preamp made in Germany. Remember the TD 403 DD, TD 1500, TD 1600/1601, TD 404 DD and TD 124 DD have no built-in phono stage.",
    models: [
      {
        name: "MM-002",
        img: null,
        tagline: "Compact MM phono stage in a metal case",
        features: [
          "Moving magnet, 40 dB gain, 47 kΩ",
          "One RCA input, one RCA output",
          "External 24 V DC supply"
        ],
        variants: [{ finish: "Black", sku: "9999303" }],
        rrp: 259, nzd: 339
      },
      {
        name: "MM-008",
        img: "img/mm008.png",
        imgNote: "MM-008 ADC shown",
        tagline: "MM and MC in one compact box",
        features: [
          "Switchable MM (40 dB) / MC (60 dB)",
          "MC loading via supplied load plugs",
          "Brushed aluminium front, 24 V DC supply"
        ],
        variants: [{ finish: "Silver", sku: "9999304" }],
        rrp: 699, nzd: 899
      },
      {
        name: "MM-008 ADC",
        img: "img/mm008.png",
        tagline: "MM-008 plus a USB converter for digitising vinyl",
        features: [
          "Everything in the MM-008",
          "24-bit A/D converter with USB output",
          "Record at up to 96 kHz to a Mac or PC"
        ],
        variants: [{ finish: "Silver", sku: "9999305" }],
        rrp: 899, nzd: 1149
      },
      {
        name: "MC 1600",
        img: "img/mc1600.png",
        isNew: true,
        tagline: "Fully balanced dual-mono phono preamp, made in Germany",
        features: [
          "MM and MC, gain +34 to +66 dB",
          "MC load 20–1280 Ω, capacitance adjustable",
          "Subsonic filter, per-channel DIP switch setup",
          "RCA and XLR inputs and outputs",
          "Configurable RGB logo illumination"
        ],
        variants: [{ finish: "Black", sku: "6624204539" }],
        rrp: 3999, nzd: 5199
      }
    ]
  },

  accessories: [
    {
      id: "racks-power",
      name: "Racks and Power Supplies",
      intro: "Dedicated support and power upgrades for the top of the range.",
      items: [
        { sku: "6624204443", name: "New Reference Rack", desc: "Dedicated equipment rack for the New Reference turntable.", rrp: 27499, nzd: 35499 },
        { sku: "6624204544", name: "TPN 124 linear power supply", desc: "External linear supply. Optional upgrade for the TD 404 DD and TD 124 DD; included with the TD 124 DD Exclusive.", rrp: 899, nzd: 1149 }
      ]
    },
    {
      id: "cleaning",
      name: "Cleaning and Care",
      intro: "Keep records, styli and bearings in showroom condition.",
      items: [
        { sku: "6624204417", name: "CA 800 antistatic vinyl cleaning arm", desc: "Aluminium arm with goat hair and carbon-fibre bristles that sweeps the record while it plays. Height adjustable.", rrp: 209, nzd: 269 },
        { sku: "6800150", name: "Cleaning set in wooden box", desc: "Complete record care set presented in a Thorens wooden box.", rrp: 169, nzd: 219 },
        { sku: "6800155", name: "Vinyl brush, goat hair", desc: "Soft goat-hair brush for dry-cleaning records.", rrp: 89.95, nzd: 119 },
        { sku: "6800152", name: "Velvet record brush", desc: "Classic velvet pad for lifting dust from the grooves.", rrp: 44.95, nzd: 59.95 },
        { sku: "6800153", name: "Carbon brush", desc: "Carbon-fibre brush to remove dust and static.", rrp: 24.95, nzd: 34.95 },
        { sku: "6800154", name: "Stylus cleaning set", desc: "Brush and fluid to keep the stylus clean.", rrp: 29.95, nzd: 39.95 },
        { sku: "6624204520", name: "Digital high-precision stylus gauge", desc: "Electronic scale for setting tracking force accurately.", rrp: 119, nzd: 159 },
        { sku: "6800198", name: "Thorens stylus gauge", desc: "Simple tracking-force gauge for quick checks.", rrp: 24.95, nzd: 34.95 },
        { sku: "6624204171", name: "Thorens bearing oil, 10 ml", desc: "Lubricant for Thorens platter bearings.", rrp: 19.95, nzd: 29.95 },
        { sku: "9999314", name: "Thorens stabiliser, chrome", desc: "Record weight in a wooden box, new version. Couples the record to the platter.", rrp: 259, nzd: 339 }
      ]
    },
    {
      id: "mats",
      name: "Platter Mats and Isolation",
      intro: "Tune the record interface and decouple the turntable from its furniture.",
      items: [
        { sku: "9800901", name: "Platter mat DM208", desc: "Replacement Thorens platter mat.", rrp: 54.95, nzd: 74.95 },
        { sku: "9801041", name: "Leather turntable mat, black", desc: "Leather platter mat.", rrp: 119, nzd: 159 },
        { sku: "9801042", name: "Leather turntable mat, brown", desc: "Leather platter mat.", rrp: 119, nzd: 159 },
        { sku: "9999318", name: "TAB 1600 absorber base", desc: "MDF, fabric and acoustic-foam sandwich that decouples the turntable to stop acoustic feedback. 450 × 45 × 378 mm.", rrp: 299, nzd: 389 }
      ]
    },
    {
      id: "belts",
      name: "Spare Parts | Belts",
      intro: "Genuine Thorens drive belts for current and classic models.",
      items: [
        { sku: "6800574", name: "Thorens belt, standard", desc: "Standard Thorens drive belt.", rrp: 39.95, nzd: 54.95 },
        { sku: "BE1744506B", name: "Belt for TD 201, TD 202, TD 204, TD 101 A, TD 102 A, TD 1500", desc: "Drive belt for current belt-drive models.", rrp: 39.95, nzd: 54.95 },
        { sku: "6800580", name: "Belt for TD 280 MKIV", desc: "Replacement belt for the classic TD 280 MKIV.", rrp: 44.95, nzd: 59.95 },
        { sku: "6800581", name: "Belt for TD 124", desc: "Replacement belt for the TD 124.", rrp: 44.95, nzd: 59.95 },
        { sku: "6800582", name: "Belt for TD 180", desc: "Replacement belt for the classic TD 180.", rrp: 44.95, nzd: 59.95 },
        { sku: "6824209", name: "Belt for Reference", desc: "Replacement belt for the Thorens Reference.", rrp: 69.95, nzd: 94.95 },
        { sku: "6826130", name: "Belt for Prestige", desc: "Replacement belt for the Thorens Prestige.", rrp: 69.95, nzd: 94.95 },
        { sku: "9800866", name: "Belt for Thorens new line incl. Acryl", desc: "Belt for current models, including Acryl versions.", rrp: 69.95, nzd: 94.95 }
      ]
    },
    {
      id: "dustcovers",
      name: "Spare Parts | Dustcovers",
      intro: "Replacement acrylic dust covers.",
      items: [
        { sku: "PT5830104", name: "Dustcover for TD 1600 / TD 1601", desc: "Replacement dust cover.", rrp: 99.95, nzd: 129 },
        { sku: "PT5830105", name: "Dustcover for TD 101 A, 102 A, 201, 202, 204, 402 DD, 403 DD, 1500", desc: "Replacement dust cover.", rrp: 99.95, nzd: 129 }
      ]
    }
  ]
};
