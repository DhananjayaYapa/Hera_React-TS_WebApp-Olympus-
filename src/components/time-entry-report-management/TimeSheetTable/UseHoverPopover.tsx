import { Popper, Paper, Typography } from '@mui/material'
import React, { useState, useCallback, useMemo, useRef } from 'react'

export function useHoverPopover() {
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null)
  const [hoverData, setHoverData] = useState<{ task?: string; comment?: string }>({})
  const hideTimerRef = useRef<number | null>(null)

  const clearHideTimer = () => {
    if (hideTimerRef.current) {
      window.clearTimeout(hideTimerRef.current)
      hideTimerRef.current = null
    }
  }

  const openPopover = useCallback(
    (event: React.MouseEvent<HTMLElement>, comment?: string | null, task?: string | null) => {
      const el = event.currentTarget
      const next = { comment: comment || '', task: task || '' }

      if (anchorEl === el && hoverData.comment === next.comment && hoverData.task === next.task) {
        return
      }

      clearHideTimer()
      setAnchorEl(el)
      setHoverData(next)
    },
    [anchorEl, hoverData]
  )

  const closePopover = useCallback(() => {
    clearHideTimer()
    hideTimerRef.current = window.setTimeout(() => {
      setAnchorEl(null)
      setHoverData({})
    }, 60) as unknown as number
  }, [])

  const element = useMemo(
    () => (
      <Popper
        open={Boolean(anchorEl)}
        anchorEl={anchorEl}
        placement="bottom"
        modifiers={[{ name: 'offset', options: { offset: [-5, -10] } }]}
        sx={{ zIndex: 2000, pointerEvents: 'none' }} 
      >
        <Paper elevation={2} sx={{ p: 1.25, maxWidth: 280 }}>
          <Typography variant="subtitle2" fontWeight={700} gutterBottom>
            {hoverData.task || 'Task'}
          </Typography>
          <Typography variant="body2" sx={{ whiteSpace: 'pre-wrap' }}>
            {hoverData.comment || 'No comments'}
          </Typography>
        </Paper>
      </Popper>
    ),
    [anchorEl, hoverData]
  )

  return { openPopover, closePopover, element }
}
