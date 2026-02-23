import { describe, it, expect, beforeEach } from 'vitest'
import { useStore } from '../store/useStore'

describe('useStore', () => {
  beforeEach(() => {
    useStore.setState(useStore.getInitialState())
  })

  it('has correct initial state', () => {
    const state = useStore.getState()
    expect(state.bricks).toEqual([])
    expect(state.selectedBrickType).toBe('brick-2x4')
    expect(state.selectedColor).toBe('#B40000')
    expect(state.mode).toBe('build')
    expect(state.rotation).toBe(0)
    expect(state.gridSize).toBe(32)
  })

  describe('addBrick', () => {
    it('adds a brick to the world', () => {
      const { addBrick } = useStore.getState()
      addBrick([0, 0, 0])
      const { bricks } = useStore.getState()
      expect(bricks).toHaveLength(1)
      expect(bricks[0].position).toEqual([0, 0, 0])
      expect(bricks[0].definitionId).toBe('brick-2x4')
      expect(bricks[0].color).toBe('#B40000')
    })

    it('generates unique ids', () => {
      const { addBrick } = useStore.getState()
      addBrick([0, 0, 0])
      addBrick([1, 0, 0])
      const { bricks } = useStore.getState()
      expect(bricks[0].id).not.toBe(bricks[1].id)
    })
  })

  describe('removeBrick', () => {
    it('removes a brick by id', () => {
      const { addBrick } = useStore.getState()
      addBrick([0, 0, 0])
      const { bricks, removeBrick } = useStore.getState()
      const result = removeBrick(bricks[0].id)
      expect(result).toBe(true)
      expect(useStore.getState().bricks).toHaveLength(0)
    })

    it('blocks removal when a brick is on top', () => {
      useStore.setState({ selectedBrickType: 'brick-1x1' })
      const { addBrick } = useStore.getState()
      addBrick([5, 0, 5])
      addBrick([5, 1.2, 5])
      const state = useStore.getState()
      expect(state.bricks).toHaveLength(2)
      const bottomId = state.bricks[0].id
      const result = state.removeBrick(bottomId)
      expect(result).toBe(false)
      expect(useStore.getState().bricks).toHaveLength(2)
    })

    it('allows removal of topmost brick', () => {
      useStore.setState({ selectedBrickType: 'brick-1x1' })
      const { addBrick } = useStore.getState()
      addBrick([5, 0, 5])
      addBrick([5, 1.2, 5])
      const state = useStore.getState()
      const topId = state.bricks[1].id
      const result = state.removeBrick(topId)
      expect(result).toBe(true)
      expect(useStore.getState().bricks).toHaveLength(1)
    })

    it('does not push history when removal is blocked', () => {
      useStore.setState({ selectedBrickType: 'brick-1x1' })
      const { addBrick } = useStore.getState()
      addBrick([5, 0, 5])
      addBrick([5, 1.2, 5])
      const pastLengthBefore = useStore.getState().past.length
      const bottomId = useStore.getState().bricks[0].id
      useStore.getState().removeBrick(bottomId)
      expect(useStore.getState().past.length).toBe(pastLengthBefore)
    })
  })

  describe('paintBrick', () => {
    it('changes brick color', () => {
      const { addBrick } = useStore.getState()
      addBrick([0, 0, 0])
      const { bricks, paintBrick } = useStore.getState()
      paintBrick(bricks[0].id, '#0055BF')
      expect(useStore.getState().bricks[0].color).toBe('#0055BF')
    })
  })

  describe('undo/redo', () => {
    it('undoes addBrick', () => {
      const { addBrick } = useStore.getState()
      addBrick([0, 0, 0])
      expect(useStore.getState().bricks).toHaveLength(1)
      useStore.getState().undo()
      expect(useStore.getState().bricks).toHaveLength(0)
    })

    it('redoes after undo', () => {
      const { addBrick } = useStore.getState()
      addBrick([0, 0, 0])
      useStore.getState().undo()
      useStore.getState().redo()
      expect(useStore.getState().bricks).toHaveLength(1)
    })

    it('clears redo stack on new action', () => {
      const { addBrick } = useStore.getState()
      addBrick([0, 0, 0])
      useStore.getState().undo()
      addBrick([5, 0, 5])
      useStore.getState().redo()
      // redo should do nothing — stack was cleared
      expect(useStore.getState().bricks).toHaveLength(1)
      expect(useStore.getState().bricks[0].position).toEqual([5, 0, 5])
    })
  })

  describe('mode switching', () => {
    it('sets interaction mode', () => {
      useStore.getState().setMode('delete')
      expect(useStore.getState().mode).toBe('delete')
    })
  })

  describe('gridSize', () => {
    it('sets grid size', () => {
      useStore.getState().setGridSize(64)
      expect(useStore.getState().gridSize).toBe(64)
    })

    it('clamps to minimum', () => {
      useStore.getState().setGridSize(2)
      expect(useStore.getState().gridSize).toBe(8)
    })

    it('clamps to maximum', () => {
      useStore.getState().setGridSize(256)
      expect(useStore.getState().gridSize).toBe(128)
    })

    it('rounds float to integer', () => {
      useStore.getState().setGridSize(20.7)
      expect(useStore.getState().gridSize).toBe(21)
    })
  })

  describe('rotation', () => {
    it('cycles rotation', () => {
      useStore.getState().cycleRotation()
      expect(useStore.getState().rotation).toBe(90)
      useStore.getState().cycleRotation()
      expect(useStore.getState().rotation).toBe(180)
      useStore.getState().cycleRotation()
      expect(useStore.getState().rotation).toBe(270)
      useStore.getState().cycleRotation()
      expect(useStore.getState().rotation).toBe(0)
    })
  })
})
