import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { apiVersion, dataset, projectId } from '@/sanity/env';
import { schema } from '@/sanity/schemaTypes';
import { structure } from '@/sanity/structure';

export default defineConfig({
  name: 'noxas-blog-studio',
  title: 'NOXAS Blog Studio',
  basePath: '/admin',
  projectId: projectId || 'missing-project-id',
  dataset,
  apiVersion,
  schema,
  plugins: [
    structureTool({
      structure,
    }),
  ],
});
