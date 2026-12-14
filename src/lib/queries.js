export const articlesQuery = `
  *[_type == "article"] | order(publishedAt desc) {
    "id": _id,
    title,
    "slug": slug.current,
    "category": category->title,
    description,
    publishedAt,
    featured,
    "tags": coalesce(tags, []),
    "image": image.asset->url,
    "imageAlt": image.alt,
    "status": "published",
    content[] {
        ...,
        _type == "image" => {
          "url": asset->url
        },
        _type == "table" => {
          rows[] {
            ...,
            cells
          }
        }
      }
  }
`;

export const categoriesQuery = `
  *[_type == "category"]
  | order(coalesce(sortOrder, 0) asc, title asc) {
    "id": _id,
    title,
    "slug": slug.current,
    description,
    sortOrder
  }
`;

export const articleBySlugQuery = `
  *[_type == "article" && slug.current == $slug][0] {
    "id": _id,
    title,
    "slug": slug.current,
    "category": category->title,
    description,
    publishedAt,
    featured,
    "tags": coalesce(tags, []),
    "image": image.asset->url,
    "imageAlt": image.alt,
    "status": "published",
    content[] {
        ...,
        _type == "image" => {
          "url": asset->url
        },
        _type == "table" => {
          rows[] {
            ...,
            cells
          }
        }
      }
  }
`;