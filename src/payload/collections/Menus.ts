import type { CollectionConfig, Field } from "payload";

import { adminsOnly, isAdminUser } from "../access.ts";

const linkDestinationOptions = [
  {
    label: "Managed page",
    value: "page",
  },
  {
    label: "Custom URL",
    value: "url",
  },
] as const;

function linkDestinationFields(): Field[] {
  return [
    {
      name: "linkType",
      type: "select",
      admin: {
        description: "Choose a managed page or enter a custom URL.",
      },
      defaultValue: "url",
      label: "Link destination",
      options: [...linkDestinationOptions],
      required: true,
    },
    {
      name: "page",
      type: "relationship",
      admin: {
        condition: (_, siblingData) => siblingData?.linkType === "page",
        description: "Select the CMS page this menu item should open.",
      },
      label: "Page",
      relationTo: "pages",
    },
    {
      name: "url",
      type: "text",
      admin: {
        condition: (_, siblingData) => siblingData?.linkType !== "page",
        description: "Use a relative path like /help-centre or a full external URL.",
      },
      label: "URL",
    },
  ];
}

export const Menus: CollectionConfig = {
  slug: "menus",
  access: {
    create: adminsOnly,
    delete: adminsOnly,
    read: () => true,
    update: adminsOnly,
  },
  admin: {
    defaultColumns: ["name", "handle", "updatedAt"],
    group: "Content",
    hidden: ({ user }) => !isAdminUser(user),
    useAsTitle: "name",
  },
  fields: [
    {
      name: "name",
      type: "text",
      required: true,
    },
    {
      name: "handle",
      type: "text",
      admin: {
        description: "Short key used by the console, for example main-menu or footer-links.",
      },
      hooks: {
        beforeValidate: [
          ({ value }) =>
            typeof value === "string"
              ? value
                  .trim()
                  .toLowerCase()
                  .replace(/[^a-z0-9]+/g, "-")
                  .replace(/(^-|-$)/g, "")
              : value,
        ],
      },
      index: true,
      required: true,
      unique: true,
    },
    {
      name: "items",
      type: "array",
      admin: {
        description: "Add, remove, rename and reorder the links shown by this menu.",
        initCollapsed: false,
      },
      fields: [
        {
          name: "label",
          type: "text",
          admin: {
            description: "The text visitors see in the menu.",
          },
          required: true,
        },
        ...linkDestinationFields(),
        {
          name: "dropdownItems",
          type: "array",
          admin: {
            description: "Optional child links shown under this menu item. Each link has its own label and destination.",
            initCollapsed: true,
          },
          fields: [
            {
              name: "label",
              type: "text",
              admin: {
                description: "The dropdown link text.",
              },
              required: true,
            },
            ...linkDestinationFields(),
          ],
          labels: {
            plural: "Dropdown links",
            singular: "Dropdown link",
          },
          label: "Dropdown links",
        },
      ],
      labels: {
        plural: "Menu items",
        singular: "Menu item",
      },
      label: "Menu items",
    },
  ],
};
