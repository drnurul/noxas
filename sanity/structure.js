export const structure = (S) =>
  S.list()
    .title('NOXAS Blog Studio')
    .items([
      S.documentTypeListItem('post').title('Blog Posts'),
      S.divider(),
      S.documentTypeListItem('category').title('Categories'),
      S.documentTypeListItem('author').title('Authors'),
    ]);
