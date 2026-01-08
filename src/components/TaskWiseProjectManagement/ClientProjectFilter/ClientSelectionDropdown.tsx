import { Autocomplete, Grid, TextField } from '@mui/material'
import type { UserClientHierarchyDto, UserClientHierarchyTeamsDto } from '../../../utilities/models'

const ClientSelectionDropdown: React.FC<{
  clientHierachy: UserClientHierarchyDto[]
  onClientChange?: (client: UserClientHierarchyDto | null) => void
  clientValue?: UserClientHierarchyDto | null
  clientHierarchyProjectList: UserClientHierarchyTeamsDto[]
  onProjectChange?: (project: UserClientHierarchyTeamsDto | null) => void
  projectValue?: UserClientHierarchyTeamsDto | null
}> = (props) => {
  return (
    <Grid container spacing={2} alignItems="center">
      <Grid size={{ xs: 12 }}>
        <Autocomplete
          size={'small'}
          value={props.clientValue || null}
          onChange={(_, newValue) => {
            props.onClientChange?.(newValue)
          }}
          options={props.clientHierachy}
          getOptionLabel={(option) => option.clientName || ''}
          renderInput={(params) => <TextField {...params} label="Client" />}
        />
      </Grid>
      <Grid size={{ xs: 12 }}>
        <Autocomplete
          size={'small'}
          value={props.projectValue || null}
          onChange={(_, newValue) => {
            props.onProjectChange?.(newValue)
          }}
          options={props.clientHierarchyProjectList}
          getOptionLabel={(option) => option.teamName || ''}
          renderInput={(params) => <TextField {...params} label="Project" />}
        />
      </Grid>
    </Grid>
  )
}
export default ClientSelectionDropdown
