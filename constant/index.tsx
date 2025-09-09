export const PORTABLE_TEXT_BLOCK = {
  type: 'block',
  styles: [
    {title: 'Normal', value: 'normal'},
    {title: 'P', value: 'p'},
    {title: 'H1', value: 'h1'},
    {title: 'H2', value: 'h2'},
    {title: 'H3', value: 'h3'},
    {title: 'H4', value: 'h4'},
    {title: 'H5', value: 'h5'},
    {title: 'Quote', value: 'blockquote'},
  ],
  lists: [
    {title: 'Bullet', value: 'bullet'},
    {title: 'Numbered', value: 'number'},
  ],
  marks: {
    decorators: [
      {title: 'Strong', value: 'strong'},
      {title: 'Emphasis', value: 'em'},
    ],
    annotations: [
      {
        name: 'link',
        type: 'object',
        title: 'Link',
        fields: [
          {
            name: 'href',
            type: 'url',
            title: 'URL',
          },
        ],
      },
      // {
      //   type: "textColor",
      // },
      // {
      //   name: "coloredText",
      //   type: "object",
      //   title: "Colored Text",
      //   fields: [
      //     {
      //       name: "color",
      //       type: "string",
      //       title: "Color",
      //       component: (props: any) => {
      //         console.log({ props });
      //         return <span style={{ color: "#0f0" }}>{props.children}</span>;
      //       },
      //       options: {
      //         list: [
      //           { title: "White", value: "#ffffff" },
      //           { title: "Orange", value: "#F3C857" },
      //         ],
      //       },
      //     },
      //   ],
      // },
    ],
  },
}
