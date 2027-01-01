import { defineArrayMember, defineField, defineType } from 'sanity';

export const blockContentType = defineType({
  title: 'Article Content',
  name: 'blockContent',
  type: 'array',
  of: [
    defineArrayMember({
      title: 'Block',
      type: 'block',
      styles: [
        { title: 'Normal', value: 'normal' },
        { title: 'Heading 2 (TOC)', value: 'h2' },
        { title: 'Heading 3 (TOC)', value: 'h3' },
        { title: 'Quote', value: 'blockquote' },
      ],
      lists: [
        { title: 'Bullet List', value: 'bullet' },
        { title: 'Numbered List', value: 'number' },
      ],
      marks: {
        decorators: [
          { title: 'Bold', value: 'strong' },
          { title: 'Italic', value: 'em' },
          { title: 'Inline Code', value: 'code' },
        ],
        annotations: [
          {
            title: 'Link',
            name: 'link',
            type: 'object',
            fields: [
              defineField({
                title: 'URL (e.g. /#contact or https://...)',
                name: 'href',
                type: 'string',
                validation: (rule) => rule.required(),
              }),
            ],
          },
        ],
      },
    }),
    defineArrayMember({
      type: 'image',
      options: { hotspot: true },
      fields: [
        defineField({
          name: 'alt',
          type: 'string',
          title: 'Alternative Text (SEO & Accessibility)',
          validation: (rule) => rule.required(),
        }),
        defineField({
          name: 'caption',
          type: 'string',
          title: 'Caption (Optional)',
        }),
      ],
    }),
    defineArrayMember({
      name: 'callout',
      title: 'Editorial Callout Box',
      type: 'object',
      fields: [
        defineField({
          name: 'type',
          title: 'Style',
          type: 'string',
          options: {
            list: [
              { title: 'Tip (Ice Blue)', value: 'tip' },
              { title: 'Info (Warm Cream)', value: 'info' },
              { title: 'Highlight (Deep Navy)', value: 'highlight' },
            ],
            layout: 'radio',
          },
          initialValue: 'tip',
        }),
        defineField({
          name: 'title',
          title: 'Callout Heading',
          type: 'string',
        }),
        defineField({
          name: 'body',
          title: 'Callout Text',
          type: 'text',
          rows: 3,
          validation: (rule) => rule.required(),
        }),
      ],
      preview: {
        select: { title: 'title', subtitle: 'body' },
        prepare({ title, subtitle }) {
          return {
            title: title || 'Editorial Callout',
            subtitle,
          };
        },
      },
    }),
    defineArrayMember({
      name: 'codeBlock',
      title: 'Code Block',
      type: 'object',
      fields: [
        defineField({
          name: 'language',
          title: 'Language',
          type: 'string',
          initialValue: 'javascript',
        }),
        defineField({
          name: 'code',
          title: 'Code',
          type: 'text',
          rows: 8,
          validation: (rule) => rule.required(),
        }),
      ],
    }),
  ],
});
