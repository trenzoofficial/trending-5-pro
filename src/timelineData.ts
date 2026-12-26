export interface TimedWord { text: string; startFrame: number; endFrame: number; }
export interface SceneTiming { audioFile: string; durationInFrames: number; words: TimedWord[]; }
export const TIMELINE_DATA: Record<string, SceneTiming> = {
  "hook": {
    "audioFile": "audio/hook.mp3",
    "durationInFrames": 286,
    "words": [
      {
        "text": "Stop",
        "startFrame": 3,
        "endFrame": 14
      },
      {
        "text": "scrolling",
        "startFrame": 14,
        "endFrame": 27
      },
      {
        "text": "Five",
        "startFrame": 37,
        "endFrame": 47
      },
      {
        "text": "open-source",
        "startFrame": 47,
        "endFrame": 63
      },
      {
        "text": "GitHub",
        "startFrame": 63,
        "endFrame": 73
      },
      {
        "text": "repos",
        "startFrame": 73,
        "endFrame": 87
      },
      {
        "text": "just",
        "startFrame": 87,
        "endFrame": 93
      },
      {
        "text": "quietly",
        "startFrame": 93,
        "endFrame": 108
      },
      {
        "text": "upgraded",
        "startFrame": 108,
        "endFrame": 122
      },
      {
        "text": "what",
        "startFrame": 122,
        "endFrame": 127
      },
      {
        "text": "AI",
        "startFrame": 128,
        "endFrame": 137
      },
      {
        "text": "coding",
        "startFrame": 137,
        "endFrame": 148
      },
      {
        "text": "agents",
        "startFrame": 149,
        "endFrame": 158
      },
      {
        "text": "can",
        "startFrame": 158,
        "endFrame": 163
      },
      {
        "text": "do",
        "startFrame": 163,
        "endFrame": 171
      },
      {
        "text": "and",
        "startFrame": 182,
        "endFrame": 186
      },
      {
        "text": "number",
        "startFrame": 186,
        "endFrame": 194
      },
      {
        "text": "four",
        "startFrame": 194,
        "endFrame": 202
      },
      {
        "text": "might",
        "startFrame": 203,
        "endFrame": 209
      },
      {
        "text": "literally",
        "startFrame": 209,
        "endFrame": 221
      },
      {
        "text": "save",
        "startFrame": 221,
        "endFrame": 230
      },
      {
        "text": "your",
        "startFrame": 230,
        "endFrame": 233
      },
      {
        "text": "next",
        "startFrame": 233,
        "endFrame": 243
      },
      {
        "text": "app",
        "startFrame": 243,
        "endFrame": 248
      },
      {
        "text": "launch",
        "startFrame": 248,
        "endFrame": 262
      }
    ]
  },
  "repo1": {
    "audioFile": "audio/repo1.mp3",
    "durationInFrames": 346,
    "words": [
      {
        "text": "First",
        "startFrame": 3,
        "endFrame": 15
      },
      {
        "text": "up",
        "startFrame": 15,
        "endFrame": 20
      },
      {
        "text": "Superpowers",
        "startFrame": 29,
        "endFrame": 51
      },
      {
        "text": "Instead",
        "startFrame": 61,
        "endFrame": 73
      },
      {
        "text": "of",
        "startFrame": 73,
        "endFrame": 76
      },
      {
        "text": "letting",
        "startFrame": 76,
        "endFrame": 83
      },
      {
        "text": "your",
        "startFrame": 83,
        "endFrame": 88
      },
      {
        "text": "AI",
        "startFrame": 89,
        "endFrame": 99
      },
      {
        "text": "agent",
        "startFrame": 102,
        "endFrame": 113
      },
      {
        "text": "wing",
        "startFrame": 113,
        "endFrame": 119
      },
      {
        "text": "it",
        "startFrame": 120,
        "endFrame": 122
      },
      {
        "text": "and",
        "startFrame": 124,
        "endFrame": 125
      },
      {
        "text": "break",
        "startFrame": 126,
        "endFrame": 134
      },
      {
        "text": "your",
        "startFrame": 134,
        "endFrame": 137
      },
      {
        "text": "codebase",
        "startFrame": 138,
        "endFrame": 155
      },
      {
        "text": "this",
        "startFrame": 162,
        "endFrame": 166
      },
      {
        "text": "skills",
        "startFrame": 167,
        "endFrame": 176
      },
      {
        "text": "framework",
        "startFrame": 176,
        "endFrame": 191
      },
      {
        "text": "forces",
        "startFrame": 191,
        "endFrame": 201
      },
      {
        "text": "a",
        "startFrame": 202,
        "endFrame": 204
      },
      {
        "text": "real",
        "startFrame": 204,
        "endFrame": 214
      },
      {
        "text": "engineering",
        "startFrame": 214,
        "endFrame": 227
      },
      {
        "text": "loop",
        "startFrame": 228,
        "endFrame": 234
      },
      {
        "text": "plan",
        "startFrame": 245,
        "endFrame": 257
      },
      {
        "text": "spec",
        "startFrame": 267,
        "endFrame": 278
      },
      {
        "text": "build",
        "startFrame": 289,
        "endFrame": 299
      },
      {
        "text": "and",
        "startFrame": 306,
        "endFrame": 309
      },
      {
        "text": "test",
        "startFrame": 309,
        "endFrame": 321
      }
    ]
  },
  "repo2": {
    "audioFile": "audio/repo2.mp3",
    "durationInFrames": 329,
    "words": [
      {
        "text": "Second",
        "startFrame": 3,
        "endFrame": 18
      },
      {
        "text": "Claude",
        "startFrame": 28,
        "endFrame": 38
      },
      {
        "text": "Bug",
        "startFrame": 38,
        "endFrame": 44
      },
      {
        "text": "Hunter",
        "startFrame": 44,
        "endFrame": 54
      },
      {
        "text": "It",
        "startFrame": 64,
        "endFrame": 70
      },
      {
        "text": "loads",
        "startFrame": 70,
        "endFrame": 78
      },
      {
        "text": "eighty-eight",
        "startFrame": 80,
        "endFrame": 91
      },
      {
        "text": "red-team",
        "startFrame": 92,
        "endFrame": 105
      },
      {
        "text": "security",
        "startFrame": 106,
        "endFrame": 120
      },
      {
        "text": "skills",
        "startFrame": 120,
        "endFrame": 133
      },
      {
        "text": "and",
        "startFrame": 133,
        "endFrame": 135
      },
      {
        "text": "six",
        "startFrame": 136,
        "endFrame": 144
      },
      {
        "text": "hundred",
        "startFrame": 145,
        "endFrame": 154
      },
      {
        "text": "eighty-one",
        "startFrame": 155,
        "endFrame": 169
      },
      {
        "text": "real",
        "startFrame": 169,
        "endFrame": 176
      },
      {
        "text": "vulnerability",
        "startFrame": 176,
        "endFrame": 197
      },
      {
        "text": "patterns",
        "startFrame": 197,
        "endFrame": 211
      },
      {
        "text": "straight",
        "startFrame": 211,
        "endFrame": 220
      },
      {
        "text": "into",
        "startFrame": 221,
        "endFrame": 225
      },
      {
        "text": "your",
        "startFrame": 225,
        "endFrame": 230
      },
      {
        "text": "workflow",
        "startFrame": 230,
        "endFrame": 247
      },
      {
        "text": "catching",
        "startFrame": 255,
        "endFrame": 266
      },
      {
        "text": "bugs",
        "startFrame": 266,
        "endFrame": 276
      },
      {
        "text": "before",
        "startFrame": 277,
        "endFrame": 287
      },
      {
        "text": "hackers",
        "startFrame": 287,
        "endFrame": 298
      },
      {
        "text": "do",
        "startFrame": 299,
        "endFrame": 304
      }
    ]
  },
  "mid_cta": {
    "audioFile": "audio/mid_cta.mp3",
    "durationInFrames": 239,
    "words": [
      {
        "text": "Quick",
        "startFrame": 3,
        "endFrame": 12
      },
      {
        "text": "pause",
        "startFrame": 12,
        "endFrame": 26
      },
      {
        "text": "Drop",
        "startFrame": 36,
        "endFrame": 45
      },
      {
        "text": "the",
        "startFrame": 45,
        "endFrame": 48
      },
      {
        "text": "word",
        "startFrame": 48,
        "endFrame": 55
      },
      {
        "text": "REPOS",
        "startFrame": 55,
        "endFrame": 67
      },
      {
        "text": "in",
        "startFrame": 67,
        "endFrame": 69
      },
      {
        "text": "the",
        "startFrame": 69,
        "endFrame": 71
      },
      {
        "text": "comments",
        "startFrame": 72,
        "endFrame": 86
      },
      {
        "text": "and",
        "startFrame": 86,
        "endFrame": 91
      },
      {
        "text": "I",
        "startFrame": 91,
        "endFrame": 93
      },
      {
        "text": "will",
        "startFrame": 93,
        "endFrame": 96
      },
      {
        "text": "send",
        "startFrame": 97,
        "endFrame": 104
      },
      {
        "text": "you",
        "startFrame": 104,
        "endFrame": 107
      },
      {
        "text": "every",
        "startFrame": 107,
        "endFrame": 114
      },
      {
        "text": "single",
        "startFrame": 114,
        "endFrame": 124
      },
      {
        "text": "link",
        "startFrame": 124,
        "endFrame": 133
      },
      {
        "text": "Stick",
        "startFrame": 143,
        "endFrame": 151
      },
      {
        "text": "around",
        "startFrame": 152,
        "endFrame": 163
      },
      {
        "text": "because",
        "startFrame": 170,
        "endFrame": 177
      },
      {
        "text": "the",
        "startFrame": 177,
        "endFrame": 180
      },
      {
        "text": "last",
        "startFrame": 180,
        "endFrame": 189
      },
      {
        "text": "three",
        "startFrame": 189,
        "endFrame": 195
      },
      {
        "text": "are",
        "startFrame": 195,
        "endFrame": 198
      },
      {
        "text": "pure",
        "startFrame": 198,
        "endFrame": 205
      },
      {
        "text": "gold",
        "startFrame": 205,
        "endFrame": 215
      }
    ]
  },
  "repo3": {
    "audioFile": "audio/repo3.mp3",
    "durationInFrames": 355,
    "words": [
      {
        "text": "Number",
        "startFrame": 3,
        "endFrame": 13
      },
      {
        "text": "three",
        "startFrame": 13,
        "endFrame": 25
      },
      {
        "text": "Diagram",
        "startFrame": 33,
        "endFrame": 46
      },
      {
        "text": "Design",
        "startFrame": 47,
        "endFrame": 58
      },
      {
        "text": "Tired",
        "startFrame": 68,
        "endFrame": 78
      },
      {
        "text": "of",
        "startFrame": 78,
        "endFrame": 81
      },
      {
        "text": "ugly",
        "startFrame": 81,
        "endFrame": 91
      },
      {
        "text": "tangled",
        "startFrame": 99,
        "endFrame": 109
      },
      {
        "text": "Mermaid",
        "startFrame": 110,
        "endFrame": 120
      },
      {
        "text": "charts",
        "startFrame": 121,
        "endFrame": 137
      },
      {
        "text": "This",
        "startFrame": 147,
        "endFrame": 155
      },
      {
        "text": "gives",
        "startFrame": 155,
        "endFrame": 161
      },
      {
        "text": "your",
        "startFrame": 161,
        "endFrame": 164
      },
      {
        "text": "coding",
        "startFrame": 164,
        "endFrame": 175
      },
      {
        "text": "agent",
        "startFrame": 175,
        "endFrame": 184
      },
      {
        "text": "fifty-four",
        "startFrame": 184,
        "endFrame": 204
      },
      {
        "text": "editorial-grade",
        "startFrame": 204,
        "endFrame": 230
      },
      {
        "text": "SVG",
        "startFrame": 230,
        "endFrame": 246
      },
      {
        "text": "diagram",
        "startFrame": 246,
        "endFrame": 261
      },
      {
        "text": "templates",
        "startFrame": 261,
        "endFrame": 273
      },
      {
        "text": "that",
        "startFrame": 273,
        "endFrame": 278
      },
      {
        "text": "look",
        "startFrame": 278,
        "endFrame": 282
      },
      {
        "text": "straight",
        "startFrame": 282,
        "endFrame": 293
      },
      {
        "text": "out",
        "startFrame": 294,
        "endFrame": 298
      },
      {
        "text": "of",
        "startFrame": 298,
        "endFrame": 300
      },
      {
        "text": "a",
        "startFrame": 301,
        "endFrame": 302
      },
      {
        "text": "flagship",
        "startFrame": 303,
        "endFrame": 318
      },
      {
        "text": "keynote",
        "startFrame": 319,
        "endFrame": 331
      }
    ]
  },
  "repo4": {
    "audioFile": "audio/repo4.mp3",
    "durationInFrames": 329,
    "words": [
      {
        "text": "Number",
        "startFrame": 3,
        "endFrame": 14
      },
      {
        "text": "four",
        "startFrame": 14,
        "endFrame": 24
      },
      {
        "text": "the",
        "startFrame": 32,
        "endFrame": 35
      },
      {
        "text": "launch",
        "startFrame": 35,
        "endFrame": 42
      },
      {
        "text": "saver",
        "startFrame": 43,
        "endFrame": 55
      },
      {
        "text": "App",
        "startFrame": 64,
        "endFrame": 68
      },
      {
        "text": "Store",
        "startFrame": 69,
        "endFrame": 75
      },
      {
        "text": "Compliance",
        "startFrame": 75,
        "endFrame": 93
      },
      {
        "text": "It",
        "startFrame": 103,
        "endFrame": 108
      },
      {
        "text": "scans",
        "startFrame": 108,
        "endFrame": 119
      },
      {
        "text": "your",
        "startFrame": 120,
        "endFrame": 122
      },
      {
        "text": "project",
        "startFrame": 123,
        "endFrame": 137
      },
      {
        "text": "against",
        "startFrame": 138,
        "endFrame": 147
      },
      {
        "text": "one",
        "startFrame": 148,
        "endFrame": 152
      },
      {
        "text": "hundred",
        "startFrame": 152,
        "endFrame": 162
      },
      {
        "text": "twenty-eight",
        "startFrame": 163,
        "endFrame": 176
      },
      {
        "text": "Apple",
        "startFrame": 176,
        "endFrame": 189
      },
      {
        "text": "and",
        "startFrame": 189,
        "endFrame": 191
      },
      {
        "text": "Google",
        "startFrame": 191,
        "endFrame": 201
      },
      {
        "text": "Play",
        "startFrame": 201,
        "endFrame": 208
      },
      {
        "text": "rejection",
        "startFrame": 209,
        "endFrame": 222
      },
      {
        "text": "traps",
        "startFrame": 222,
        "endFrame": 233
      },
      {
        "text": "and",
        "startFrame": 234,
        "endFrame": 237
      },
      {
        "text": "privacy",
        "startFrame": 238,
        "endFrame": 252
      },
      {
        "text": "rules",
        "startFrame": 253,
        "endFrame": 262
      },
      {
        "text": "before",
        "startFrame": 262,
        "endFrame": 273
      },
      {
        "text": "reviewers",
        "startFrame": 273,
        "endFrame": 288
      },
      {
        "text": "ever",
        "startFrame": 289,
        "endFrame": 294
      },
      {
        "text": "see",
        "startFrame": 295,
        "endFrame": 302
      },
      {
        "text": "it",
        "startFrame": 302,
        "endFrame": 305
      }
    ]
  },
  "repo5": {
    "audioFile": "audio/repo5.mp3",
    "durationInFrames": 317,
    "words": [
      {
        "text": "And",
        "startFrame": 3,
        "endFrame": 9
      },
      {
        "text": "number",
        "startFrame": 9,
        "endFrame": 16
      },
      {
        "text": "five",
        "startFrame": 17,
        "endFrame": 27
      },
      {
        "text": "CLI",
        "startFrame": 37,
        "endFrame": 46
      },
      {
        "text": "Anything",
        "startFrame": 46,
        "endFrame": 59
      },
      {
        "text": "It",
        "startFrame": 69,
        "endFrame": 74
      },
      {
        "text": "wraps",
        "startFrame": 74,
        "endFrame": 82
      },
      {
        "text": "everyday",
        "startFrame": 83,
        "endFrame": 94
      },
      {
        "text": "desktop",
        "startFrame": 94,
        "endFrame": 110
      },
      {
        "text": "and",
        "startFrame": 112,
        "endFrame": 115
      },
      {
        "text": "web",
        "startFrame": 115,
        "endFrame": 121
      },
      {
        "text": "software",
        "startFrame": 121,
        "endFrame": 133
      },
      {
        "text": "into",
        "startFrame": 134,
        "endFrame": 139
      },
      {
        "text": "clean",
        "startFrame": 140,
        "endFrame": 149
      },
      {
        "text": "command-line",
        "startFrame": 150,
        "endFrame": 165
      },
      {
        "text": "tools",
        "startFrame": 166,
        "endFrame": 177
      },
      {
        "text": "so",
        "startFrame": 186,
        "endFrame": 191
      },
      {
        "text": "any",
        "startFrame": 192,
        "endFrame": 199
      },
      {
        "text": "AI",
        "startFrame": 199,
        "endFrame": 211
      },
      {
        "text": "agent",
        "startFrame": 211,
        "endFrame": 223
      },
      {
        "text": "can",
        "startFrame": 223,
        "endFrame": 227
      },
      {
        "text": "control",
        "startFrame": 228,
        "endFrame": 241
      },
      {
        "text": "apps",
        "startFrame": 241,
        "endFrame": 248
      },
      {
        "text": "that",
        "startFrame": 248,
        "endFrame": 252
      },
      {
        "text": "never",
        "startFrame": 253,
        "endFrame": 262
      },
      {
        "text": "even",
        "startFrame": 262,
        "endFrame": 268
      },
      {
        "text": "had",
        "startFrame": 269,
        "endFrame": 273
      },
      {
        "text": "an",
        "startFrame": 274,
        "endFrame": 276
      },
      {
        "text": "API",
        "startFrame": 277,
        "endFrame": 293
      }
    ]
  },
  "outro": {
    "audioFile": "audio/outro.mp3",
    "durationInFrames": 209,
    "words": [
      {
        "text": "Which",
        "startFrame": 3,
        "endFrame": 10
      },
      {
        "text": "one",
        "startFrame": 10,
        "endFrame": 13
      },
      {
        "text": "are",
        "startFrame": 13,
        "endFrame": 15
      },
      {
        "text": "you",
        "startFrame": 16,
        "endFrame": 18
      },
      {
        "text": "cloning",
        "startFrame": 19,
        "endFrame": 28
      },
      {
        "text": "first",
        "startFrame": 28,
        "endFrame": 41
      },
      {
        "text": "Comment",
        "startFrame": 51,
        "endFrame": 63
      },
      {
        "text": "one",
        "startFrame": 64,
        "endFrame": 67
      },
      {
        "text": "through",
        "startFrame": 68,
        "endFrame": 72
      },
      {
        "text": "five",
        "startFrame": 73,
        "endFrame": 83
      },
      {
        "text": "hit",
        "startFrame": 90,
        "endFrame": 92
      },
      {
        "text": "follow",
        "startFrame": 93,
        "endFrame": 102
      },
      {
        "text": "for",
        "startFrame": 103,
        "endFrame": 107
      },
      {
        "text": "daily",
        "startFrame": 107,
        "endFrame": 116
      },
      {
        "text": "dev",
        "startFrame": 116,
        "endFrame": 123
      },
      {
        "text": "drops",
        "startFrame": 123,
        "endFrame": 137
      },
      {
        "text": "and",
        "startFrame": 141,
        "endFrame": 145
      },
      {
        "text": "replay",
        "startFrame": 146,
        "endFrame": 157
      },
      {
        "text": "if",
        "startFrame": 158,
        "endFrame": 161
      },
      {
        "text": "you",
        "startFrame": 162,
        "endFrame": 164
      },
      {
        "text": "missed",
        "startFrame": 164,
        "endFrame": 171
      },
      {
        "text": "a",
        "startFrame": 171,
        "endFrame": 172
      },
      {
        "text": "repo",
        "startFrame": 172,
        "endFrame": 185
      }
    ]
  }
};
