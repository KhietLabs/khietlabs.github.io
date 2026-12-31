export const DEMO_TICKETS = [
  {
    "ticket": "ER-D7CD51F8820378F4",
    "tenant": "lab-79",
    "source": "osquery",
    "device": "588b2f70-c1ac-58bb-8d6d-865ee4a2ef81",
    "browser": "chrome",
    "user": "1001",
    "profile": "default",
    "profile_ref": "3c84305037ac",
    "extension_id": "hiajpafkbdjfpdphphehmkflfacmfnbo",
    "name": "Ledger Lens",
    "v_a": "2.9.1",
    "v_b": "2.10.0",
    "events": [
      "UPGRADE",
      "API_ADD",
      "HOST_ADD"
    ],
    "detail": {
      "API_ADD": [
        "cookies",
        "scripting"
      ],
      "HOST_ADD": [
        "<all_urls>"
      ]
    },
    "score_a": 7,
    "score_b": 92,
    "abcs": [
      42,
      30,
      0,
      20
    ],
    "band": "CRITICAL",
    "possible": 92,
    "priority": "P1",
    "evidence_a": {
      "a": [
        "activeTab",
        "storage"
      ],
      "h": [],
      "oa": [],
      "oh": [],
      "cs": [],
      "mh": "fbb3cee466b267a3f9b85c0d50a8a084aeb96d4e5a53f64a1210d4b3a1aa3559",
      "state": "?",
      "store": "true"
    },
    "evidence_b": {
      "a": [
        "activeTab",
        "cookies",
        "scripting",
        "storage"
      ],
      "h": [
        "<all_urls>"
      ],
      "oa": [],
      "oh": [],
      "cs": [],
      "mh": "765d762c5a5145bd1beab991791d6b2da41aad25c85c007254b4ffe2b21be42d",
      "state": "?",
      "store": "true"
    },
    "file_a": "01-osquery-A.json",
    "file_b": "01-osquery-B.json",
    "loc_a": "/snapshot/0",
    "loc_b": "/snapshot/0",
    "sha_a": "5933ae8d0e95dba26de499f53d488eb092eefd53bfd1be761d82f0adfba60d15",
    "sha_b": "39ac598adf7f8fc7f579b338e6d21690c890def2fb8840c4cd9bf16552887ef1",
    "time_a": "2026-12-01T02:00:00Z",
    "time_b": "2026-12-15T02:00:00Z",
    "policy": "ER-MV3-1",
    "grant": "UNKNOWN",
    "owner": "",
    "reviewer": "",
    "decision": "PENDING",
    "reason": "",
    "due": "",
    "expires": "",
    "external_ref": "",
    "decided_at": ""
  },
  {
    "ticket": "ER-2209EA327429F6CC",
    "tenant": "lab-79",
    "source": "ninjaone",
    "device": "3022",
    "browser": "chrome",
    "user": "u07",
    "profile": "Default",
    "profile_ref": "9dd3363af1e1",
    "extension_id": "almlijnkdnfhhocaplcadaigocgjlegc",
    "name": "Page QA",
    "v_a": "",
    "v_b": "2.2",
    "events": [
      "NEW_OBSERVED"
    ],
    "detail": {},
    "score_a": null,
    "score_b": 85,
    "abcs": [
      55,
      30,
      0,
      0
    ],
    "band": "CRITICAL",
    "possible": 85,
    "priority": "P1",
    "evidence_a": null,
    "evidence_b": {
      "a": [
        "debugger",
        "proxy"
      ],
      "h": [
        "*://*/*"
      ],
      "oa": [],
      "oh": [],
      "cs": [],
      "mh": "?",
      "state": "?",
      "store": "?"
    },
    "file_a": "02-ninjaone-A.json",
    "file_b": "02-ninjaone-B.csv",
    "loc_a": "",
    "loc_b": "row 3 /scopes/0/items/1",
    "sha_a": "d00ca65c23120a21e4f3f899afd30526d2b3a667b81218ff0259feacdc8bf0c6",
    "sha_b": "8fbfce7ba64e7b9fedf6a687d04f5454b33fe2767b0331084404c02b2da98914",
    "time_a": "2026-12-01T02:00:00Z",
    "time_b": "2026-12-15T02:00:00Z",
    "policy": "ER-MV3-1",
    "grant": "UNKNOWN",
    "owner": "",
    "reviewer": "",
    "decision": "PENDING",
    "reason": "",
    "due": "",
    "expires": "",
    "external_ref": "",
    "decided_at": ""
  },
  {
    "ticket": "ER-25A55E1E20A83414",
    "tenant": "lab-79",
    "source": "ninjaone",
    "device": "3021",
    "browser": "edge",
    "user": "u07",
    "profile": "Default",
    "profile_ref": "c1420c6c325e",
    "extension_id": "moknioffpdpcfmblnicfdjfakigiaaje",
    "name": "Clip Notes",
    "v_a": "2.0.0",
    "v_b": "2.0.1",
    "events": [
      "UPGRADE",
      "OPTIONAL_API_ADD",
      "OPTIONAL_HOST_ADD"
    ],
    "detail": {
      "OPTIONAL_API_ADD": [
        "clipboardRead"
      ],
      "OPTIONAL_HOST_ADD": [
        "<all_urls>"
      ]
    },
    "score_a": 2,
    "score_b": 2,
    "abcs": [
      2,
      0,
      0,
      0
    ],
    "band": "LOW",
    "possible": 56,
    "priority": "P2",
    "evidence_a": {
      "a": [
        "storage"
      ],
      "h": [],
      "oa": [],
      "oh": [],
      "cs": [],
      "mh": "?",
      "state": "?",
      "store": "?"
    },
    "evidence_b": {
      "a": [
        "storage"
      ],
      "h": [],
      "oa": [
        "clipboardRead"
      ],
      "oh": [
        "<all_urls>"
      ],
      "cs": [],
      "mh": "?",
      "state": "?",
      "store": "?"
    },
    "file_a": "02-ninjaone-A.json",
    "file_b": "02-ninjaone-B.csv",
    "loc_a": "/results/0 /scopes/0/items/1",
    "loc_b": "row 2 /scopes/0/items/1",
    "sha_a": "d00ca65c23120a21e4f3f899afd30526d2b3a667b81218ff0259feacdc8bf0c6",
    "sha_b": "8fbfce7ba64e7b9fedf6a687d04f5454b33fe2767b0331084404c02b2da98914",
    "time_a": "2026-12-01T02:00:00Z",
    "time_b": "2026-12-15T02:00:00Z",
    "policy": "ER-MV3-1",
    "grant": "UNKNOWN",
    "owner": "",
    "reviewer": "",
    "decision": "PENDING",
    "reason": "",
    "due": "",
    "expires": "",
    "external_ref": "",
    "decided_at": ""
  },
  {
    "ticket": "ER-36A7EDA3389AB631",
    "tenant": "lab-79",
    "source": "ninjaone",
    "device": "3021",
    "browser": "edge",
    "user": "u07",
    "profile": "Default",
    "profile_ref": "c1420c6c325e",
    "extension_id": "jkjjglbmbljljgckbdngecmieohcgmeg",
    "name": "Desk Companion",
    "v_a": "2.9.0",
    "v_b": "3.0.0",
    "events": [
      "UPGRADE",
      "API_ADD"
    ],
    "detail": {
      "API_ADD": [
        "nativeMessaging"
      ]
    },
    "score_a": 2,
    "score_b": 41,
    "abcs": [
      41,
      0,
      0,
      0
    ],
    "band": "MEDIUM",
    "possible": 41,
    "priority": "P2",
    "evidence_a": {
      "a": [
        "storage"
      ],
      "h": [],
      "oa": [],
      "oh": [],
      "cs": [],
      "mh": "?",
      "state": "?",
      "store": "?"
    },
    "evidence_b": {
      "a": [
        "nativeMessaging",
        "storage"
      ],
      "h": [],
      "oa": [],
      "oh": [],
      "cs": [],
      "mh": "?",
      "state": "?",
      "store": "?"
    },
    "file_a": "02-ninjaone-A.json",
    "file_b": "02-ninjaone-B.csv",
    "loc_a": "/results/0 /scopes/0/items/0",
    "loc_b": "row 2 /scopes/0/items/0",
    "sha_a": "d00ca65c23120a21e4f3f899afd30526d2b3a667b81218ff0259feacdc8bf0c6",
    "sha_b": "8fbfce7ba64e7b9fedf6a687d04f5454b33fe2767b0331084404c02b2da98914",
    "time_a": "2026-12-01T02:00:00Z",
    "time_b": "2026-12-15T02:00:00Z",
    "policy": "ER-MV3-1",
    "grant": "UNKNOWN",
    "owner": "",
    "reviewer": "",
    "decision": "PENDING",
    "reason": "",
    "due": "",
    "expires": "",
    "external_ref": "",
    "decided_at": ""
  },
  {
    "ticket": "ER-AEFC6988D8A8997D",
    "tenant": "lab-79",
    "source": "intune",
    "device": "c862cfef-0e0f-583b-bd62-fc01da3bdb18",
    "browser": "chrome",
    "user": "u07",
    "profile": "Default",
    "profile_ref": "e3c33599d028",
    "extension_id": "lgkgjacjcmfkdaoakijohahjgmoldnco",
    "name": "Grid View",
    "v_a": "3.9",
    "v_b": "4.0",
    "events": [
      "UPGRADE",
      "API_ADD",
      "OPTIONAL_API_DROP",
      "OPTIONAL_TO_REQUIRED"
    ],
    "detail": {
      "API_ADD": [
        "cookies"
      ],
      "OPTIONAL_API_DROP": [
        "cookies"
      ]
    },
    "score_a": 12,
    "score_b": 43,
    "abcs": [
      33,
      10,
      0,
      0
    ],
    "band": "MEDIUM",
    "possible": 43,
    "priority": "P2",
    "evidence_a": {
      "a": [
        "storage"
      ],
      "h": [
        "https://accounts.example.test/*"
      ],
      "oa": [
        "cookies"
      ],
      "oh": [],
      "cs": [],
      "mh": "?",
      "state": "?",
      "store": "?"
    },
    "evidence_b": {
      "a": [
        "cookies",
        "storage"
      ],
      "h": [
        "https://accounts.example.test/*"
      ],
      "oa": [],
      "oh": [],
      "cs": [],
      "mh": "?",
      "state": "?",
      "store": "?"
    },
    "file_a": "03-intune-A.csv",
    "file_b": "03-intune-B.csv",
    "loc_a": "row 2 /scopes/0/items/0",
    "loc_b": "row 2 /scopes/0/items/0",
    "sha_a": "5e233226ffe8f5eebec8e208147bfea9673f046910c0ee42c8d219ae22efbe7f",
    "sha_b": "83c9f652809c59de5d0576557c1d0796ece74e2781b06a44e25228addb044ace",
    "time_a": "2026-12-01T02:00:00Z",
    "time_b": "2026-12-15T02:00:00Z",
    "policy": "ER-MV3-1",
    "grant": "UNKNOWN",
    "owner": "",
    "reviewer": "",
    "decision": "PENDING",
    "reason": "",
    "due": "",
    "expires": "",
    "external_ref": "",
    "decided_at": ""
  },
  {
    "ticket": "ER-B7E006526151439F",
    "tenant": "lab-79",
    "source": "osquery",
    "device": "588b2f70-c1ac-58bb-8d6d-865ee4a2ef81",
    "browser": "chrome",
    "user": "1001",
    "profile": "default",
    "profile_ref": "3c84305037ac",
    "extension_id": "nicclgncfloghlgbhaopofkdknoobego",
    "name": "Market Watch",
    "v_a": "1.8.0",
    "v_b": "1.8.0",
    "events": [
      "SAME_VERSION_HASH_CHANGED",
      "CONTENT_CHANGED"
    ],
    "detail": {
      "CONTENT_CHANGED": [
        [
          {
            "matches": [
              "https://*.example.test/*"
            ],
            "js": [
              "widget.js"
            ],
            "all_frames": false
          }
        ],
        [
          {
            "matches": [
              "https://*/*"
            ],
            "js": [
              "widget.js"
            ],
            "all_frames": true
          }
        ]
      ]
    },
    "score_a": 18,
    "score_b": 30,
    "abcs": [
      2,
      0,
      28,
      0
    ],
    "band": "MEDIUM",
    "possible": 30,
    "priority": "P2",
    "evidence_a": {
      "a": [
        "storage"
      ],
      "h": [],
      "oa": [],
      "oh": [],
      "cs": [
        {
          "matches": [
            "https://*.example.test/*"
          ],
          "js": [
            "widget.js"
          ],
          "all_frames": false
        }
      ],
      "mh": "5c955df831f84fb54f2170eb24c7f7a4b19f2bece87ec695633558171dffee42",
      "state": "?",
      "store": "true"
    },
    "evidence_b": {
      "a": [
        "storage"
      ],
      "h": [],
      "oa": [],
      "oh": [],
      "cs": [
        {
          "matches": [
            "https://*/*"
          ],
          "js": [
            "widget.js"
          ],
          "all_frames": true
        }
      ],
      "mh": "16f1207c2759cddc4ae7edceafa1978f6f743d3f73ce0fc52777b0dac219f514",
      "state": "?",
      "store": "true"
    },
    "file_a": "01-osquery-A.json",
    "file_b": "01-osquery-B.json",
    "loc_a": "/snapshot/6",
    "loc_b": "/snapshot/6",
    "sha_a": "5933ae8d0e95dba26de499f53d488eb092eefd53bfd1be761d82f0adfba60d15",
    "sha_b": "39ac598adf7f8fc7f579b338e6d21690c890def2fb8840c4cd9bf16552887ef1",
    "time_a": "2026-12-01T02:00:00Z",
    "time_b": "2026-12-15T02:00:00Z",
    "policy": "ER-MV3-1",
    "grant": "UNKNOWN",
    "owner": "",
    "reviewer": "",
    "decision": "PENDING",
    "reason": "",
    "due": "",
    "expires": "",
    "external_ref": "",
    "decided_at": ""
  },
  {
    "ticket": "ER-BFAE7A9780F71C86",
    "tenant": "lab-79",
    "source": "intune",
    "device": "c862cfef-0e0f-583b-bd62-fc01da3bdb18",
    "browser": "chrome",
    "user": "u07",
    "profile": "Default",
    "profile_ref": "e3c33599d028",
    "extension_id": "plimmddappomiofkkcdijmhlgjgkfoch",
    "name": "New Badge",
    "v_a": "",
    "v_b": "1.0.0",
    "events": [
      "NEW_OBSERVED"
    ],
    "detail": {},
    "score_a": null,
    "score_b": 23,
    "abcs": [
      23,
      0,
      0,
      0
    ],
    "band": "MEDIUM",
    "possible": 23,
    "priority": "P2",
    "evidence_a": null,
    "evidence_b": {
      "a": [
        "activeTab",
        "scripting"
      ],
      "h": [],
      "oa": [],
      "oh": [],
      "cs": [],
      "mh": "?",
      "state": "?",
      "store": "?"
    },
    "file_a": "03-intune-A.csv",
    "file_b": "03-intune-B.csv",
    "loc_a": "",
    "loc_b": "row 2 /scopes/0/items/1",
    "sha_a": "5e233226ffe8f5eebec8e208147bfea9673f046910c0ee42c8d219ae22efbe7f",
    "sha_b": "83c9f652809c59de5d0576557c1d0796ece74e2781b06a44e25228addb044ace",
    "time_a": "2026-12-01T02:00:00Z",
    "time_b": "2026-12-15T02:00:00Z",
    "policy": "ER-MV3-1",
    "grant": "UNKNOWN",
    "owner": "",
    "reviewer": "",
    "decision": "PENDING",
    "reason": "",
    "due": "",
    "expires": "",
    "external_ref": "",
    "decided_at": ""
  },
  {
    "ticket": "ER-5465A371EBB11DF0",
    "tenant": "lab-79",
    "source": "osquery",
    "device": "588b2f70-c1ac-58bb-8d6d-865ee4a2ef81",
    "browser": "chrome",
    "user": "1001",
    "profile": "default",
    "profile_ref": "3c84305037ac",
    "extension_id": "nmchmdcphemhbelpaikfdnbpjeoedaje",
    "name": "PDF Quick Print",
    "v_a": "",
    "v_b": "1.0.1",
    "events": [
      "NEW_OBSERVED"
    ],
    "detail": {},
    "score_a": null,
    "score_b": 37,
    "abcs": [
      27,
      0,
      0,
      10
    ],
    "band": "MEDIUM",
    "possible": 37,
    "priority": "P2",
    "evidence_a": null,
    "evidence_b": {
      "a": [
        "downloads",
        "downloads.open",
        "tabs"
      ],
      "h": [],
      "oa": [],
      "oh": [],
      "cs": [],
      "mh": "fbef810e98d31c851f647b269f1b030c62fc3aef9f02ddd680b54aa2402fc1d8",
      "state": "?",
      "store": "false"
    },
    "file_a": "01-osquery-A.json",
    "file_b": "01-osquery-B.json",
    "loc_a": "",
    "loc_b": "/snapshot/8",
    "sha_a": "5933ae8d0e95dba26de499f53d488eb092eefd53bfd1be761d82f0adfba60d15",
    "sha_b": "39ac598adf7f8fc7f579b338e6d21690c890def2fb8840c4cd9bf16552887ef1",
    "time_a": "2026-12-01T02:00:00Z",
    "time_b": "2026-12-15T02:00:00Z",
    "policy": "ER-MV3-1",
    "grant": "UNKNOWN",
    "owner": "",
    "reviewer": "",
    "decision": "PENDING",
    "reason": "",
    "due": "",
    "expires": "",
    "external_ref": "",
    "decided_at": ""
  },
  {
    "ticket": "ER-C772C16CA4E4E698",
    "tenant": "lab-79",
    "source": "osquery",
    "device": "588b2f70-c1ac-58bb-8d6d-865ee4a2ef81",
    "browser": "edge",
    "user": "1001",
    "profile": "default",
    "profile_ref": "f61d4253d1f5",
    "extension_id": "fdpfdlahlcomgndnfhmddkfpdjckhace",
    "name": "Page Translator",
    "v_a": "1.0.0",
    "v_b": "1.0.0",
    "events": [
      "SAME_VERSION_HASH_CHANGED",
      "HOST_DROP"
    ],
    "detail": {
      "HOST_DROP": [
        "*://*/*"
      ]
    },
    "score_a": 66,
    "score_b": 31,
    "abcs": [
      21,
      10,
      0,
      0
    ],
    "band": "MEDIUM",
    "possible": 31,
    "priority": "P2",
    "evidence_a": {
      "a": [
        "scripting",
        "storage"
      ],
      "h": [
        "*://*/*"
      ],
      "oa": [],
      "oh": [],
      "cs": [],
      "mh": "d1c3c712b875c432f375b11943990f3265cce028ee6b990c0b37cbbf7bfe4577",
      "state": "?",
      "store": "true"
    },
    "evidence_b": {
      "a": [
        "scripting",
        "storage"
      ],
      "h": [
        "https://accounts.example.test/*"
      ],
      "oa": [],
      "oh": [],
      "cs": [],
      "mh": "7233016895ccf79be219588ccd4ff63f53a0bb99bc92a3258183cad02fc746d7",
      "state": "?",
      "store": "true"
    },
    "file_a": "01-osquery-A.json",
    "file_b": "01-osquery-B.json",
    "loc_a": "/snapshot/5",
    "loc_b": "/snapshot/5",
    "sha_a": "5933ae8d0e95dba26de499f53d488eb092eefd53bfd1be761d82f0adfba60d15",
    "sha_b": "39ac598adf7f8fc7f579b338e6d21690c890def2fb8840c4cd9bf16552887ef1",
    "time_a": "2026-12-01T02:00:00Z",
    "time_b": "2026-12-15T02:00:00Z",
    "policy": "ER-MV3-1",
    "grant": "UNKNOWN",
    "owner": "",
    "reviewer": "",
    "decision": "PENDING",
    "reason": "",
    "due": "",
    "expires": "",
    "external_ref": "",
    "decided_at": ""
  },
  {
    "ticket": "ER-2E88385893F765E0",
    "tenant": "lab-79",
    "source": "intune",
    "device": "34e72117-0778-52ce-beb2-268bab481c4b",
    "browser": "edge",
    "user": "u07",
    "profile": "Default",
    "profile_ref": "4029d7895df9",
    "extension_id": "olpjhmphfdmejeknaknaocbbhdbfpgfn",
    "name": "Site Archive",
    "v_a": "1.5.1",
    "v_b": "1.5.1",
    "events": [
      "HOST_ADD"
    ],
    "detail": {
      "HOST_ADD": [
        "*://*/*"
      ]
    },
    "score_a": 31,
    "score_b": 66,
    "abcs": [
      21,
      30,
      0,
      15
    ],
    "band": "HIGH",
    "possible": 66,
    "priority": "P2",
    "evidence_a": {
      "a": [
        "scripting",
        "storage"
      ],
      "h": [
        "https://accounts.example.test/*"
      ],
      "oa": [],
      "oh": [],
      "cs": [],
      "mh": "?",
      "state": "?",
      "store": "?"
    },
    "evidence_b": {
      "a": [
        "scripting",
        "storage"
      ],
      "h": [
        "*://*/*"
      ],
      "oa": [],
      "oh": [],
      "cs": [],
      "mh": "?",
      "state": "?",
      "store": "?"
    },
    "file_a": "03-intune-A.csv",
    "file_b": "03-intune-B.csv",
    "loc_a": "row 3 /scopes/0/items/0",
    "loc_b": "row 3 /scopes/0/items/0",
    "sha_a": "5e233226ffe8f5eebec8e208147bfea9673f046910c0ee42c8d219ae22efbe7f",
    "sha_b": "83c9f652809c59de5d0576557c1d0796ece74e2781b06a44e25228addb044ace",
    "time_a": "2026-12-01T02:00:00Z",
    "time_b": "2026-12-15T02:00:00Z",
    "policy": "ER-MV3-1",
    "grant": "UNKNOWN",
    "owner": "",
    "reviewer": "",
    "decision": "PENDING",
    "reason": "",
    "due": "",
    "expires": "",
    "external_ref": "",
    "decided_at": ""
  },
  {
    "ticket": "ER-A9DD35804B251485",
    "tenant": "lab-79",
    "source": "ninjaone",
    "device": "3022",
    "browser": "chrome",
    "user": "u07",
    "profile": "Default",
    "profile_ref": "9dd3363af1e1",
    "extension_id": "ainjchmhmppbknfjbmpadchaihpnbmnm",
    "name": "Vault Helper",
    "v_a": "1.10.0",
    "v_b": "1.9.0",
    "events": [
      "ROLLBACK"
    ],
    "detail": {},
    "score_a": 23,
    "score_b": 23,
    "abcs": [
      23,
      0,
      0,
      0
    ],
    "band": "MEDIUM",
    "possible": 23,
    "priority": "P2",
    "evidence_a": {
      "a": [
        "history",
        "storage"
      ],
      "h": [],
      "oa": [],
      "oh": [],
      "cs": [],
      "mh": "?",
      "state": "?",
      "store": "?"
    },
    "evidence_b": {
      "a": [
        "history",
        "storage"
      ],
      "h": [],
      "oa": [],
      "oh": [],
      "cs": [],
      "mh": "?",
      "state": "?",
      "store": "?"
    },
    "file_a": "02-ninjaone-A.json",
    "file_b": "02-ninjaone-B.csv",
    "loc_a": "/results/1 /scopes/0/items/0",
    "loc_b": "row 3 /scopes/0/items/0",
    "sha_a": "d00ca65c23120a21e4f3f899afd30526d2b3a667b81218ff0259feacdc8bf0c6",
    "sha_b": "8fbfce7ba64e7b9fedf6a687d04f5454b33fe2767b0331084404c02b2da98914",
    "time_a": "2026-12-01T02:00:00Z",
    "time_b": "2026-12-15T02:00:00Z",
    "policy": "ER-MV3-1",
    "grant": "UNKNOWN",
    "owner": "",
    "reviewer": "",
    "decision": "PENDING",
    "reason": "",
    "due": "",
    "expires": "",
    "external_ref": "",
    "decided_at": ""
  },
  {
    "ticket": "ER-68B416290F195650",
    "tenant": "lab-79",
    "source": "intune",
    "device": "0379ced5-7073-5fb9-95ea-d238d8bb605c",
    "browser": "edge",
    "user": "u07",
    "profile": "Default",
    "profile_ref": "6051bd4cc3d4",
    "extension_id": "pngamfgdejbapkbhfdfloepgaabnjbbm",
    "name": "Report Kit",
    "v_a": "1.0.0",
    "v_b": "",
    "events": [
      "SCOPE_GAP"
    ],
    "detail": {},
    "score_a": 2,
    "score_b": null,
    "abcs": [],
    "band": "N/A",
    "possible": null,
    "priority": "DATA",
    "evidence_a": {
      "a": [
        "storage"
      ],
      "h": [],
      "oa": [],
      "oh": [],
      "cs": [],
      "mh": "?",
      "state": "?",
      "store": "?"
    },
    "evidence_b": null,
    "file_a": "03-intune-A.csv",
    "file_b": "03-intune-B.csv",
    "loc_a": "row 5 /scopes/0/items/0",
    "loc_b": "",
    "sha_a": "5e233226ffe8f5eebec8e208147bfea9673f046910c0ee42c8d219ae22efbe7f",
    "sha_b": "83c9f652809c59de5d0576557c1d0796ece74e2781b06a44e25228addb044ace",
    "time_a": "2026-12-01T02:00:00Z",
    "time_b": "2026-12-15T02:00:00Z",
    "policy": "ER-MV3-1",
    "grant": "UNKNOWN",
    "owner": "",
    "reviewer": "",
    "decision": "NEEDS_DATA",
    "reason": "",
    "due": "",
    "expires": "",
    "external_ref": "",
    "decided_at": ""
  },
  {
    "ticket": "ER-F8918B5649D09FCB",
    "tenant": "lab-79",
    "source": "intune",
    "device": "0379ced5-7073-5fb9-95ea-d238d8bb605c",
    "browser": "edge",
    "user": "u07",
    "profile": "Profile 3",
    "profile_ref": "f405923c3dd9",
    "extension_id": "pngamfgdejbapkbhfdfloepgaabnjbbm",
    "name": "Report Kit",
    "v_a": "",
    "v_b": "1.0.0",
    "events": [
      "SCOPE_GAP"
    ],
    "detail": {},
    "score_a": null,
    "score_b": 2,
    "abcs": [
      2,
      0,
      0,
      0
    ],
    "band": "LOW",
    "possible": 2,
    "priority": "DATA",
    "evidence_a": null,
    "evidence_b": {
      "a": [
        "storage"
      ],
      "h": [],
      "oa": [],
      "oh": [],
      "cs": [],
      "mh": "?",
      "state": "?",
      "store": "?"
    },
    "file_a": "03-intune-A.csv",
    "file_b": "03-intune-B.csv",
    "loc_a": "",
    "loc_b": "row 5 /scopes/0/items/0",
    "sha_a": "5e233226ffe8f5eebec8e208147bfea9673f046910c0ee42c8d219ae22efbe7f",
    "sha_b": "83c9f652809c59de5d0576557c1d0796ece74e2781b06a44e25228addb044ace",
    "time_a": "2026-12-01T02:00:00Z",
    "time_b": "2026-12-15T02:00:00Z",
    "policy": "ER-MV3-1",
    "grant": "UNKNOWN",
    "owner": "",
    "reviewer": "",
    "decision": "NEEDS_DATA",
    "reason": "",
    "due": "",
    "expires": "",
    "external_ref": "",
    "decided_at": ""
  },
  {
    "ticket": "ER-A179363EC87DBF2D",
    "tenant": "lab-79",
    "source": "intune",
    "device": "480f6af0-45e0-5ed8-88a3-f3edc0eb94ff",
    "browser": "chrome",
    "user": "u07",
    "profile": "Default",
    "profile_ref": "607546fce0d4",
    "extension_id": "aokaelmkdkafjinlabfmacbckfgaofon",
    "name": "Support Panel",
    "v_a": "1.0.0",
    "v_b": "",
    "events": [
      "SCOPE_GAP"
    ],
    "detail": {},
    "score_a": 2,
    "score_b": null,
    "abcs": [],
    "band": "N/A",
    "possible": null,
    "priority": "DATA",
    "evidence_a": {
      "a": [
        "storage"
      ],
      "h": [],
      "oa": [],
      "oh": [],
      "cs": [],
      "mh": "?",
      "state": "?",
      "store": "?"
    },
    "evidence_b": null,
    "file_a": "03-intune-A.csv",
    "file_b": "03-intune-B.csv",
    "loc_a": "row 4 /scopes/0/items/0",
    "loc_b": "",
    "sha_a": "5e233226ffe8f5eebec8e208147bfea9673f046910c0ee42c8d219ae22efbe7f",
    "sha_b": "83c9f652809c59de5d0576557c1d0796ece74e2781b06a44e25228addb044ace",
    "time_a": "2026-12-01T02:00:00Z",
    "time_b": "2026-12-15T02:00:00Z",
    "policy": "ER-MV3-1",
    "grant": "UNKNOWN",
    "owner": "",
    "reviewer": "",
    "decision": "NEEDS_DATA",
    "reason": "",
    "due": "",
    "expires": "",
    "external_ref": "",
    "decided_at": ""
  },
  {
    "ticket": "ER-148E94D1D5E6ADD0",
    "tenant": "lab-79",
    "source": "ninjaone",
    "device": "3023",
    "browser": "chrome",
    "user": "u07",
    "profile": "Default",
    "profile_ref": "890c63915fde",
    "extension_id": "iglcppnjjlgmblhaecicecnikamggggc",
    "name": "Ticket Helper",
    "v_a": "1.0.0",
    "v_b": "",
    "events": [
      "SCOPE_GAP"
    ],
    "detail": {},
    "score_a": 2,
    "score_b": null,
    "abcs": [],
    "band": "N/A",
    "possible": null,
    "priority": "DATA",
    "evidence_a": {
      "a": [
        "storage"
      ],
      "h": [],
      "oa": [],
      "oh": [],
      "cs": [],
      "mh": "?",
      "state": "?",
      "store": "?"
    },
    "evidence_b": null,
    "file_a": "02-ninjaone-A.json",
    "file_b": "02-ninjaone-B.csv",
    "loc_a": "/results/2 /scopes/0/items/0",
    "loc_b": "",
    "sha_a": "d00ca65c23120a21e4f3f899afd30526d2b3a667b81218ff0259feacdc8bf0c6",
    "sha_b": "8fbfce7ba64e7b9fedf6a687d04f5454b33fe2767b0331084404c02b2da98914",
    "time_a": "2026-12-01T02:00:00Z",
    "time_b": "2026-12-15T02:00:00Z",
    "policy": "ER-MV3-1",
    "grant": "UNKNOWN",
    "owner": "",
    "reviewer": "",
    "decision": "NEEDS_DATA",
    "reason": "",
    "due": "",
    "expires": "",
    "external_ref": "",
    "decided_at": ""
  },
  {
    "ticket": "ER-D000067D70C9F49A",
    "tenant": "lab-79",
    "source": "ninjaone",
    "device": "3021",
    "browser": "chrome",
    "user": "u07",
    "profile": "Profile 2",
    "profile_ref": "c9c43d5a4267",
    "extension_id": "dnckhcffjbeonmkdfdijlooecnmchbkf",
    "name": "Focus Timer",
    "v_a": "1.0.0",
    "v_b": "",
    "events": [
      "NO_LONGER_OBSERVED"
    ],
    "detail": {},
    "score_a": 2,
    "score_b": null,
    "abcs": [],
    "band": "N/A",
    "possible": null,
    "priority": "P3",
    "evidence_a": {
      "a": [
        "storage"
      ],
      "h": [],
      "oa": [],
      "oh": [],
      "cs": [],
      "mh": "?",
      "state": "?",
      "store": "?"
    },
    "evidence_b": null,
    "file_a": "02-ninjaone-A.json",
    "file_b": "02-ninjaone-B.csv",
    "loc_a": "/results/0 /scopes/1/items/0",
    "loc_b": "",
    "sha_a": "d00ca65c23120a21e4f3f899afd30526d2b3a667b81218ff0259feacdc8bf0c6",
    "sha_b": "8fbfce7ba64e7b9fedf6a687d04f5454b33fe2767b0331084404c02b2da98914",
    "time_a": "2026-12-01T02:00:00Z",
    "time_b": "2026-12-15T02:00:00Z",
    "policy": "ER-MV3-1",
    "grant": "UNKNOWN",
    "owner": "",
    "reviewer": "",
    "decision": "PENDING",
    "reason": "",
    "due": "",
    "expires": "",
    "external_ref": "",
    "decided_at": ""
  },
  {
    "ticket": "ER-305F9F89F28B21AB",
    "tenant": "lab-79",
    "source": "osquery",
    "device": "588b2f70-c1ac-58bb-8d6d-865ee4a2ef81",
    "browser": "chrome",
    "user": "1001",
    "profile": "default",
    "profile_ref": "3c84305037ac",
    "extension_id": "hbplnlfghpgnchkkdocfgnjblgakfdfl",
    "name": "Meeting Notes",
    "v_a": "1.2.9",
    "v_b": "1.3.0",
    "events": [
      "UPGRADE"
    ],
    "detail": {},
    "score_a": 4,
    "score_b": 4,
    "abcs": [
      4,
      0,
      0,
      0
    ],
    "band": "LOW",
    "possible": 4,
    "priority": "P3",
    "evidence_a": {
      "a": [
        "notifications",
        "storage"
      ],
      "h": [],
      "oa": [],
      "oh": [],
      "cs": [],
      "mh": "aba196db11e116c6248edd60039a8b1bb95b83e9a1e815b343d1ee7de3e93cfc",
      "state": "?",
      "store": "true"
    },
    "evidence_b": {
      "a": [
        "notifications",
        "storage"
      ],
      "h": [],
      "oa": [],
      "oh": [],
      "cs": [],
      "mh": "e9172ff799c39f9b2e10e3d9ebe217506cd2bc3bac80353946ff7dcae89a4419",
      "state": "?",
      "store": "true"
    },
    "file_a": "01-osquery-A.json",
    "file_b": "01-osquery-B.json",
    "loc_a": "/snapshot/1",
    "loc_b": "/snapshot/1",
    "sha_a": "5933ae8d0e95dba26de499f53d488eb092eefd53bfd1be761d82f0adfba60d15",
    "sha_b": "39ac598adf7f8fc7f579b338e6d21690c890def2fb8840c4cd9bf16552887ef1",
    "time_a": "2026-12-01T02:00:00Z",
    "time_b": "2026-12-15T02:00:00Z",
    "policy": "ER-MV3-1",
    "grant": "UNKNOWN",
    "owner": "",
    "reviewer": "",
    "decision": "PENDING",
    "reason": "",
    "due": "",
    "expires": "",
    "external_ref": "",
    "decided_at": ""
  },
  {
    "ticket": "ER-8CC9C215F07981DB",
    "tenant": "lab-79",
    "source": "osquery",
    "device": "588b2f70-c1ac-58bb-8d6d-865ee4a2ef81",
    "browser": "chrome",
    "user": "1001",
    "profile": "default",
    "profile_ref": "3c84305037ac",
    "extension_id": "bojjghcccgllimbohaicldcdmeckifka",
    "name": "Old Viewer",
    "v_a": "4.8.0",
    "v_b": "",
    "events": [
      "NO_LONGER_OBSERVED"
    ],
    "detail": {},
    "score_a": 23,
    "score_b": null,
    "abcs": [],
    "band": "N/A",
    "possible": null,
    "priority": "P3",
    "evidence_a": {
      "a": [
        "history",
        "storage"
      ],
      "h": [],
      "oa": [],
      "oh": [],
      "cs": [],
      "mh": "48a61d557dfe8a55860c8e0ac6e664664d7ef5195ed69a6a34387004d875a936",
      "state": "?",
      "store": "true"
    },
    "evidence_b": null,
    "file_a": "01-osquery-A.json",
    "file_b": "01-osquery-B.json",
    "loc_a": "/snapshot/7",
    "loc_b": "",
    "sha_a": "5933ae8d0e95dba26de499f53d488eb092eefd53bfd1be761d82f0adfba60d15",
    "sha_b": "39ac598adf7f8fc7f579b338e6d21690c890def2fb8840c4cd9bf16552887ef1",
    "time_a": "2026-12-01T02:00:00Z",
    "time_b": "2026-12-15T02:00:00Z",
    "policy": "ER-MV3-1",
    "grant": "UNKNOWN",
    "owner": "",
    "reviewer": "",
    "decision": "PENDING",
    "reason": "",
    "due": "",
    "expires": "",
    "external_ref": "",
    "decided_at": ""
  },
  {
    "ticket": "ER-5614F9D78DE689E6",
    "tenant": "lab-79",
    "source": "intune",
    "device": "61064c0b-9036-557d-adc2-97d4f6d145f6",
    "browser": "chrome",
    "user": "u07",
    "profile": "Default",
    "profile_ref": "ab4dbeebb0b4",
    "extension_id": "oahimmgjoifknmaejighckdikffibbgh",
    "name": "Trợ lý, bản thử",
    "v_a": "2.0",
    "v_b": "2.1.0",
    "events": [
      "UPGRADE"
    ],
    "detail": {},
    "score_a": 12,
    "score_b": 12,
    "abcs": [
      2,
      10,
      0,
      0
    ],
    "band": "LOW",
    "possible": 12,
    "priority": "P3",
    "evidence_a": {
      "a": [
        "storage"
      ],
      "h": [
        "https://portal.example.test/*"
      ],
      "oa": [],
      "oh": [],
      "cs": [],
      "mh": "?",
      "state": "?",
      "store": "?"
    },
    "evidence_b": {
      "a": [
        "storage"
      ],
      "h": [
        "https://portal.example.test/*"
      ],
      "oa": [],
      "oh": [],
      "cs": [],
      "mh": "?",
      "state": "?",
      "store": "?"
    },
    "file_a": "03-intune-A.csv",
    "file_b": "03-intune-B.csv",
    "loc_a": "row 6 /scopes/0/items/0",
    "loc_b": "row 6 /scopes/0/items/0",
    "sha_a": "5e233226ffe8f5eebec8e208147bfea9673f046910c0ee42c8d219ae22efbe7f",
    "sha_b": "83c9f652809c59de5d0576557c1d0796ece74e2781b06a44e25228addb044ace",
    "time_a": "2026-12-01T02:00:00Z",
    "time_b": "2026-12-15T02:00:00Z",
    "policy": "ER-MV3-1",
    "grant": "UNKNOWN",
    "owner": "",
    "reviewer": "",
    "decision": "PENDING",
    "reason": "",
    "due": "",
    "expires": "",
    "external_ref": "",
    "decided_at": ""
  }
];
export const DEMO_REPORTS = [
  {
    "source": "osquery",
    "rows": [
      8,
      8
    ],
    "scopes": [
      4,
      4
    ],
    "diagnostics": [
      [],
      [
        [
          "UNREFERENCED",
          "588b2f70-c1ac-58bb-8d6d-865ee4a2ef81",
          "/snapshot/7"
        ]
      ]
    ]
  },
  {
    "source": "ninjaone",
    "rows": [
      5,
      4
    ],
    "scopes": [
      4,
      4
    ],
    "diagnostics": [
      [],
      [
        [
          "COLLECTION_FAILED",
          "3023",
          "row 4"
        ]
      ]
    ]
  },
  {
    "source": "intune",
    "rows": [
      7,
      7
    ],
    "scopes": [
      6,
      5
    ],
    "diagnostics": [
      [],
      [
        [
          "OVERFLOW",
          "480f6af0-45e0-5ed8-88a3-f3edc0eb94ff",
          "row 4"
        ]
      ]
    ]
  }
];
export const POLICY = {
  "revision": "ER-MV3-1",
  "bands": {
    "LOW": 0,
    "MEDIUM": 20,
    "HIGH": 45,
    "CRITICAL": 75
  },
  "api": {
    "alarms": 2,
    "storage": 2,
    "contextMenus": 2,
    "idle": 2,
    "notifications": 3,
    "sidePanel": 3,
    "unlimitedStorage": 4,
    "activeTab": 6,
    "offscreen": 6,
    "tabGroups": 6,
    "identity": 8,
    "identity.email": 9,
    "clipboardWrite": 10,
    "bookmarks": 12,
    "topSites": 12,
    "tabs": 12,
    "webNavigation": 14,
    "declarativeNetRequestFeedback": 14,
    "downloads": 15,
    "sessions": 15,
    "privacy": 16,
    "browsingData": 16,
    "geolocation": 16,
    "contentSettings": 16,
    "declarativeNetRequest": 18,
    "declarativeNetRequestWithHostAccess": 18,
    "scripting": 20,
    "downloads.open": 20,
    "webRequest": 20,
    "history": 22,
    "pageCapture": 22,
    "desktopCapture": 24,
    "tabCapture": 24,
    "clipboardRead": 25,
    "userScripts": 26,
    "management": 28,
    "webRequestAuthProvider": 28,
    "cookies": 32,
    "webRequestBlocking": 32,
    "proxy": 35,
    "nativeMessaging": 40,
    "debugger": 50
  },
  "api_cap": 55,
  "host": {
    "exact": 10,
    "suffix": 18,
    "file": 20,
    "wide": 30
  },
  "content": {
    "exact": 8,
    "suffix": 16,
    "file": 20,
    "wide": 24,
    "extra": 4,
    "cap": 28
  },
  "bonus": {
    "cookies_wide": 20,
    "script_wide": 15,
    "request_wide": 15,
    "downloads_open": 10
  }
};
