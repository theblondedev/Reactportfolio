import {
    defineType,
    defineArrayMember,
    defineField,
  } from "sanity";
  
  export const blockContent = defineType({
    name: "blockContent",
    title: "Article Content",
    type: "array",
  
    of: [
      defineArrayMember({
        type: "block",
  
        styles: [
          { title: "Normal", value: "normal" },
          { title: "Heading 2", value: "h2" },
          { title: "Heading 3", value: "h3" },
          { title: "Heading 4", value: "h4" },
          { title: "Quote", value: "blockquote" },
        ],
  
        lists: [
          { title: "Bullet", value: "bullet" },
          { title: "Numbered", value: "number" },
        ],
  
        marks: {
          decorators: [
            { title: "Bold", value: "strong" },
            { title: "Italic", value: "em" },
            { title: "Code", value: "code" },
          ],
  
          annotations: [
            {
              name: "link",
              title: "Link",
              type: "object",
  
              fields: [
                defineField({
                  name: "href",
                  title: "URL",
                  type: "url",
                  validation: (Rule) =>
                    Rule.required().uri({
                      scheme: ["http", "https", "mailto"],
                    }),
                }),
              ],
            },
          ],
        },
      }),
  
      defineArrayMember({
        type: 'table',
      }),
      
      defineArrayMember({
        type: "image",
  
        options: {
          hotspot: true,
        },
        
  
        fields: [
          defineField({
            name: "alt",
            title: "Alternative Text",
            type: "string",
            validation: (Rule) => Rule.required(),
          }),
  
          defineField({
            name: "caption",
            title: "Image Caption",
            type: "string",
          }),
        ],
      }),
    ],
  });