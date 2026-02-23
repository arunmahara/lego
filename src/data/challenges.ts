import type { Challenge } from '../types'

export const CHALLENGES: Challenge[] = [
  // ═══════════════════════════════════════════
  // BEGINNER
  // ═══════════════════════════════════════════
  {
    id: 'little-tree',
    name: 'Little Tree',
    difficulty: 'beginner',
    steps: [
      {
        instruction: 'Place two brown 2×2 bricks as the trunk, stacked on the baseplate.',
        bricks: [
          { definitionId: 'brick-2x2', color: '#583927', position: [16, 0, 16], rotation: 0 },
          { definitionId: 'brick-2x2', color: '#583927', position: [16, 1.2, 16], rotation: 0 },
        ],
      },
      {
        instruction: 'Build a wide green canopy with four 2×2 bricks around the trunk.',
        bricks: [
          { definitionId: 'brick-2x2', color: '#237841', position: [15, 2.4, 15], rotation: 0 },
          { definitionId: 'brick-2x2', color: '#237841', position: [17, 2.4, 15], rotation: 0 },
          { definitionId: 'brick-2x2', color: '#237841', position: [15, 2.4, 17], rotation: 0 },
          { definitionId: 'brick-2x2', color: '#237841', position: [17, 2.4, 17], rotation: 0 },
        ],
      },
      {
        instruction: 'Add two dark green 2×2 bricks for a narrower middle layer.',
        bricks: [
          { definitionId: 'brick-2x2', color: '#184632', position: [15, 3.6, 16], rotation: 0 },
          { definitionId: 'brick-2x2', color: '#184632', position: [17, 3.6, 16], rotation: 0 },
        ],
      },
      {
        instruction: 'Cap the tree with a lime 2×2 brick at the very top.',
        bricks: [
          { definitionId: 'brick-2x2', color: '#BBE90B', position: [16, 4.8, 16], rotation: 0 },
        ],
      },
    ],
  },
  {
    id: 'cozy-armchair',
    name: 'Cozy Armchair',
    difficulty: 'beginner',
    steps: [
      {
        instruction: 'Place a dark blue 2×4 brick as the seat.',
        bricks: [
          { definitionId: 'brick-2x4', color: '#0A3463', position: [16, 0, 16], rotation: 0 },
        ],
      },
      {
        instruction: 'Place brown 2×4 bricks on each side as armrests.',
        bricks: [
          { definitionId: 'brick-2x4', color: '#583927', position: [14, 0, 16], rotation: 0 },
          { definitionId: 'brick-2x4', color: '#583927', position: [18, 0, 16], rotation: 0 },
        ],
      },
      {
        instruction: 'Stack two dark blue 2×2 bricks behind the seat as the backrest.',
        bricks: [
          { definitionId: 'brick-2x2', color: '#0A3463', position: [16, 0, 20], rotation: 0 },
          { definitionId: 'brick-2x2', color: '#0A3463', position: [16, 1.2, 20], rotation: 0 },
        ],
      },
      {
        instruction: 'Add brown 2×2 bricks on top of each armrest for raised armrest tops.',
        bricks: [
          { definitionId: 'brick-2x2', color: '#583927', position: [14, 1.2, 18], rotation: 0 },
          { definitionId: 'brick-2x2', color: '#583927', position: [18, 1.2, 18], rotation: 0 },
        ],
      },
    ],
  },
  {
    id: 'desert-cactus',
    name: 'Desert Cactus',
    difficulty: 'beginner',
    steps: [
      {
        instruction: 'Place a tan and a brown 2×4 brick side by side as the flower pot.',
        bricks: [
          { definitionId: 'brick-2x4', color: '#E4CD9E', position: [15, 0, 16], rotation: 0 },
          { definitionId: 'brick-2x4', color: '#583927', position: [17, 0, 16], rotation: 0 },
        ],
      },
      {
        instruction: 'Stack three green 2×2 bricks on the pot as the cactus trunk.',
        bricks: [
          { definitionId: 'brick-2x2', color: '#237841', position: [16, 1.2, 17], rotation: 0 },
          { definitionId: 'brick-2x2', color: '#237841', position: [16, 2.4, 17], rotation: 0 },
          { definitionId: 'brick-2x2', color: '#237841', position: [16, 3.6, 17], rotation: 0 },
        ],
      },
      {
        instruction: 'Build the left arm with two green 2×2 bricks beside the trunk.',
        bricks: [
          { definitionId: 'brick-2x2', color: '#237841', position: [13, 0, 17], rotation: 0 },
          { definitionId: 'brick-2x2', color: '#237841', position: [13, 1.2, 17], rotation: 0 },
        ],
      },
      {
        instruction: 'Build the right arm with two green 2×2 bricks on the other side.',
        bricks: [
          { definitionId: 'brick-2x2', color: '#237841', position: [19, 0, 17], rotation: 0 },
          { definitionId: 'brick-2x2', color: '#237841', position: [19, 1.2, 17], rotation: 0 },
        ],
      },
    ],
  },
  // ═══════════════════════════════════════════
  // INTERMEDIATE
  // ═══════════════════════════════════════════
  {
    id: 'lighthouse',
    name: 'Lighthouse',
    difficulty: 'intermediate',
    steps: [
      {
        instruction: 'Stack three white 2×2 bricks as the lighthouse base.',
        bricks: [
          { definitionId: 'brick-2x2', color: '#FFFFFF', position: [16, 0, 16], rotation: 0 },
          { definitionId: 'brick-2x2', color: '#FFFFFF', position: [16, 1.2, 16], rotation: 0 },
          { definitionId: 'brick-2x2', color: '#FFFFFF', position: [16, 2.4, 16], rotation: 0 },
        ],
      },
      {
        instruction: 'Add a red 2×2 brick as the first colored stripe.',
        bricks: [
          { definitionId: 'brick-2x2', color: '#B40000', position: [16, 3.6, 16], rotation: 0 },
        ],
      },
      {
        instruction: 'Continue the tower with a white stripe and another red stripe.',
        bricks: [
          { definitionId: 'brick-2x2', color: '#FFFFFF', position: [16, 4.8, 16], rotation: 0 },
          { definitionId: 'brick-2x2', color: '#B40000', position: [16, 6.0, 16], rotation: 0 },
        ],
      },
      {
        instruction: 'Add two dark gray plates as a wide observation deck.',
        bricks: [
          { definitionId: 'plate-2x4', color: '#6C6E68', position: [15, 7.2, 15], rotation: 0 },
          { definitionId: 'plate-2x4', color: '#6C6E68', position: [17, 7.2, 15], rotation: 0 },
        ],
      },
      {
        instruction: 'Place a yellow 2×2 light room and a red slope roof on top.',
        bricks: [
          { definitionId: 'brick-2x2', color: '#F2CD37', position: [16, 7.6, 16], rotation: 0 },
          { definitionId: 'slope-2x2', color: '#B40000', position: [16, 8.8, 16], rotation: 0 },
        ],
      },
    ],
  },
  {
    id: 'race-car',
    name: 'Race Car',
    difficulty: 'intermediate',
    steps: [
      {
        instruction: 'Place two black 2×4 bricks sideways as the front and rear wheel axles.',
        bricks: [
          { definitionId: 'brick-2x4', color: '#1B2A34', position: [15, 0, 14], rotation: 90 },
          { definitionId: 'brick-2x4', color: '#1B2A34', position: [15, 0, 20], rotation: 90 },
        ],
      },
      {
        instruction: 'Fill the center with two red 2×4 bricks as the body floor.',
        bricks: [
          { definitionId: 'brick-2x4', color: '#B40000', position: [15, 0, 16], rotation: 90 },
          { definitionId: 'brick-2x4', color: '#B40000', position: [15, 0, 18], rotation: 90 },
        ],
      },
      {
        instruction: 'Add three red 2×4 bricks on top for the upper body panels.',
        bricks: [
          { definitionId: 'brick-2x4', color: '#B40000', position: [15, 1.2, 14], rotation: 90 },
          { definitionId: 'brick-2x4', color: '#B40000', position: [15, 1.2, 16], rotation: 90 },
          { definitionId: 'brick-2x4', color: '#B40000', position: [15, 1.2, 18], rotation: 90 },
        ],
      },
      {
        instruction: 'Place two white slope bricks at the front as the windshield.',
        bricks: [
          { definitionId: 'slope-2x2', color: '#FFFFFF', position: [15, 1.2, 20], rotation: 0 },
          { definitionId: 'slope-2x2', color: '#FFFFFF', position: [17, 1.2, 20], rotation: 0 },
        ],
      },
      {
        instruction: 'Add a dark blue 2×2 brick as the cockpit behind the windshield.',
        bricks: [
          { definitionId: 'brick-2x2', color: '#0A3463', position: [16, 2.4, 17], rotation: 0 },
        ],
      },
      {
        instruction: 'Place two yellow slope bricks at the rear as the spoiler.',
        bricks: [
          { definitionId: 'slope-2x2', color: '#F2CD37', position: [15, 2.4, 14], rotation: 0 },
          { definitionId: 'slope-2x2', color: '#F2CD37', position: [17, 2.4, 14], rotation: 0 },
        ],
      },
    ],
  },
  {
    id: 'castle-tower',
    name: 'Castle Tower',
    difficulty: 'intermediate',
    steps: [
      {
        instruction: 'Lay two gray 2×4 bricks sideways as the tower foundation.',
        bricks: [
          { definitionId: 'brick-2x4', color: '#A0A5A9', position: [15, 0, 16], rotation: 90 },
          { definitionId: 'brick-2x4', color: '#A0A5A9', position: [15, 0, 18], rotation: 90 },
        ],
      },
      {
        instruction: 'Cross-lay two gray 2×4 bricks perpendicular on the second layer.',
        bricks: [
          { definitionId: 'brick-2x4', color: '#A0A5A9', position: [15, 1.2, 16], rotation: 0 },
          { definitionId: 'brick-2x4', color: '#A0A5A9', position: [17, 1.2, 16], rotation: 0 },
        ],
      },
      {
        instruction: 'Add two dark gray 2×4 bricks sideways for the middle section.',
        bricks: [
          { definitionId: 'brick-2x4', color: '#6C6E68', position: [15, 2.4, 16], rotation: 90 },
          { definitionId: 'brick-2x4', color: '#6C6E68', position: [15, 2.4, 18], rotation: 90 },
        ],
      },
      {
        instruction: 'Place two light gray 2×4 bricks as the upper walls.',
        bricks: [
          { definitionId: 'brick-2x4', color: '#A0A5A9', position: [15, 3.6, 16], rotation: 0 },
          { definitionId: 'brick-2x4', color: '#A0A5A9', position: [17, 3.6, 16], rotation: 0 },
        ],
      },
      {
        instruction: 'Place two dark gray 1×1 bricks at diagonal corners as battlements.',
        bricks: [
          { definitionId: 'brick-1x1', color: '#6C6E68', position: [15, 4.8, 16], rotation: 0 },
          { definitionId: 'brick-1x1', color: '#6C6E68', position: [18, 4.8, 19], rotation: 0 },
        ],
      },
      {
        instruction: 'Top the tower with a red slope as the turret cap.',
        bricks: [
          { definitionId: 'slope-2x2', color: '#B40000', position: [16, 4.8, 17], rotation: 0 },
        ],
      },
    ],
  },
  // ═══════════════════════════════════════════
  // ADVANCED
  // ═══════════════════════════════════════════
  {
    id: 'fire-truck',
    name: 'Fire Truck',
    difficulty: 'advanced',
    steps: [
      {
        instruction: 'Lay three black 2×4 bricks in a row as the long chassis.',
        bricks: [
          { definitionId: 'brick-2x4', color: '#1B2A34', position: [16, 0, 12], rotation: 0 },
          { definitionId: 'brick-2x4', color: '#1B2A34', position: [16, 0, 16], rotation: 0 },
          { definitionId: 'brick-2x4', color: '#1B2A34', position: [16, 0, 20], rotation: 0 },
        ],
      },
      {
        instruction: 'Add three red 2×4 bricks on top as the lower body.',
        bricks: [
          { definitionId: 'brick-2x4', color: '#B40000', position: [16, 1.2, 12], rotation: 0 },
          { definitionId: 'brick-2x4', color: '#B40000', position: [16, 1.2, 16], rotation: 0 },
          { definitionId: 'brick-2x4', color: '#B40000', position: [16, 1.2, 20], rotation: 0 },
        ],
      },
      {
        instruction: 'Build three red 2×2 bricks as the upper body section.',
        bricks: [
          { definitionId: 'brick-2x2', color: '#B40000', position: [16, 2.4, 12], rotation: 0 },
          { definitionId: 'brick-2x2', color: '#B40000', position: [16, 2.4, 14], rotation: 0 },
          { definitionId: 'brick-2x2', color: '#B40000', position: [16, 2.4, 16], rotation: 0 },
        ],
      },
      {
        instruction: 'Add a white slope windshield and a gray 2×4 ladder on the body.',
        bricks: [
          { definitionId: 'slope-2x2', color: '#FFFFFF', position: [16, 2.4, 20], rotation: 0 },
          { definitionId: 'brick-2x4', color: '#6C6E68', position: [16, 3.6, 13], rotation: 0 },
        ],
      },
      {
        instruction: 'Build the white cab with three 2×2 bricks.',
        bricks: [
          { definitionId: 'brick-2x2', color: '#FFFFFF', position: [16, 2.4, 18], rotation: 0 },
          { definitionId: 'brick-2x2', color: '#FFFFFF', position: [16, 3.6, 18], rotation: 0 },
          { definitionId: 'brick-2x2', color: '#FFFFFF', position: [16, 3.6, 20], rotation: 0 },
        ],
      },
      {
        instruction: 'Place a yellow plate on the cab roof as the light bar.',
        bricks: [
          { definitionId: 'plate-1x1', color: '#F2CD37', position: [16, 4.8, 19], rotation: 0 },
        ],
      },
      {
        instruction: 'Add two red 1×1 bricks as emergency lights on top of the cab.',
        bricks: [
          { definitionId: 'brick-1x1', color: '#B40000', position: [16, 4.8, 20], rotation: 0 },
          { definitionId: 'brick-1x1', color: '#B40000', position: [17, 4.8, 20], rotation: 0 },
        ],
      },
    ],
  },
  {
    id: 'stone-chapel',
    name: 'Stone Chapel',
    difficulty: 'advanced',
    steps: [
      {
        instruction: 'Lay three gray 2×4 bricks side by side as the chapel foundation.',
        bricks: [
          { definitionId: 'brick-2x4', color: '#A0A5A9', position: [14, 0, 16], rotation: 0 },
          { definitionId: 'brick-2x4', color: '#A0A5A9', position: [16, 0, 16], rotation: 0 },
          { definitionId: 'brick-2x4', color: '#A0A5A9', position: [18, 0, 16], rotation: 0 },
        ],
      },
      {
        instruction: 'Add three blue 2×4 bricks as the first stained glass band.',
        bricks: [
          { definitionId: 'brick-2x4', color: '#0055BF', position: [14, 1.2, 16], rotation: 0 },
          { definitionId: 'brick-2x4', color: '#0055BF', position: [16, 1.2, 16], rotation: 0 },
          { definitionId: 'brick-2x4', color: '#0055BF', position: [18, 1.2, 16], rotation: 0 },
        ],
      },
      {
        instruction: 'Add three red 2×4 bricks as the second stained glass band.',
        bricks: [
          { definitionId: 'brick-2x4', color: '#B40000', position: [14, 2.4, 16], rotation: 0 },
          { definitionId: 'brick-2x4', color: '#B40000', position: [16, 2.4, 16], rotation: 0 },
          { definitionId: 'brick-2x4', color: '#B40000', position: [18, 2.4, 16], rotation: 0 },
        ],
      },
      {
        instruction: 'Add three yellow 2×4 bricks as the third stained glass band.',
        bricks: [
          { definitionId: 'brick-2x4', color: '#F2CD37', position: [14, 3.6, 16], rotation: 0 },
          { definitionId: 'brick-2x4', color: '#F2CD37', position: [16, 3.6, 16], rotation: 0 },
          { definitionId: 'brick-2x4', color: '#F2CD37', position: [18, 3.6, 16], rotation: 0 },
        ],
      },
      {
        instruction: 'Place three brown 2×4 bricks as the roof ridge.',
        bricks: [
          { definitionId: 'brick-2x4', color: '#583927', position: [14, 4.8, 16], rotation: 0 },
          { definitionId: 'brick-2x4', color: '#583927', position: [16, 4.8, 16], rotation: 0 },
          { definitionId: 'brick-2x4', color: '#583927', position: [18, 4.8, 16], rotation: 0 },
        ],
      },
      {
        instruction: 'Add four brown slope bricks as the angled roof sections.',
        bricks: [
          { definitionId: 'slope-2x2', color: '#583927', position: [14, 6.0, 16], rotation: 0 },
          { definitionId: 'slope-2x2', color: '#583927', position: [14, 6.0, 18], rotation: 0 },
          { definitionId: 'slope-2x2', color: '#583927', position: [18, 6.0, 16], rotation: 0 },
          { definitionId: 'slope-2x2', color: '#583927', position: [18, 6.0, 18], rotation: 0 },
        ],
      },
      {
        instruction: 'Stack two gray 2×2 bricks in the center as the bell tower.',
        bricks: [
          { definitionId: 'brick-2x2', color: '#A0A5A9', position: [16, 6.0, 17], rotation: 0 },
          { definitionId: 'brick-2x2', color: '#A0A5A9', position: [16, 7.2, 17], rotation: 0 },
        ],
      },
      {
        instruction: 'Top the bell tower with a brown slope as the steeple.',
        bricks: [
          { definitionId: 'slope-2x2', color: '#583927', position: [16, 8.4, 17], rotation: 0 },
        ],
      },
    ],
  },
]
