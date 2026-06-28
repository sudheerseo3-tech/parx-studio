import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { schemaTypes } from './schemas'

export default defineConfig({
  name: 'parx-interiors',
  title: 'Parx Interiors CMS',
  projectId: 'dx9xg01d',
  dataset: 'production',
  plugins: [structureTool()],
  schema: { types: schemaTypes },
})
