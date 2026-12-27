import { useState } from 'react';
import Pagination from '../src/components/Pagination'; // adjust path as needed
import { styled } from 'styled-components';
import { themeArgType, THEMES, THEMES_SOURCE } from './themes';

export default {
  title: 'Organisms/Pagination',
  component: Pagination,
  parameters: {
    docs: {
      description: {
        component: 'A simple pagination component to navigate through pages.',
      },
      source: {
        language: 'jsx',
        code: `
          import Pagination from 'meticulous-ui/components/Pagination';

          function Example() {
            const [page, setPage] = useState(1);

            return (
              <Pagination
                totalPages={10}
                pageNumber={page}
                setPageNumber={setPage}
                theme="blue"
                size="medium"
              />
            );
          }
        `,
      },
    },
  },
  argTypes: {
    theme: themeArgType,
    size: {
      control: 'select',
      options: ['small', 'medium', 'large'],
    },
    totalPages: {
      control: { type: 'number' },
      description: 'Mandatory numeric prop representing total pages',
      defaultValue: 0,
    },
    pageNumber: {
      control: { type: 'number' },
      description: 'Mandatory numeric prop representing current page',
      defaultValue: 0,
    },
    isDisabled: {
      control: { type: 'boolean' },
      description: 'Boolean prop, if true then disabled',
      defaultValue: false,
    },
    setPageNumber: { action: 'pageChanged' },
  },
};

// Default story
export const Default = (args) => {
  const [pageNumber, setPageNumber] = useState(args.pageNumber || 1);

  const handlePageChange = (num) => {
    setPageNumber(num);
    args.setPageNumber(num);
  };

  return <Pagination {...args} pageNumber={pageNumber} setPageNumber={handlePageChange} />;
};

export const ManyPages = {
  name: 'Many Pages',
  parameters: {
    controls: { disable: true },
    actions: { disable: true },
    docs: {
      source: {
        language: 'jsx',
        code: `
import { useState } from 'react';
import Pagination from 'meticulous-ui/components/Pagination';

const ManyPages = () => {
  const [pageNumber, setPageNumber] = useState(1);
  return <Pagination pageNumber={pageNumber} totalPages={50} setPageNumber={setPageNumber} />;
};
        `,
      },
    },
  },
  render: () => {
    const [pageNumber, setPageNumber] = useState(1);
    const totalPages = 50;

    return (
      <Pagination
        {...{
          pageNumber,
          totalPages,
          setPageNumber,
        }}
      />
    );
  },
};

export const DifferentColors = {
  name: 'Different Colors',
  parameters: {
    controls: { disable: true },
    actions: { disable: true },
    docs: {
      source: {
        language: 'jsx',
        code: `
import { useState } from 'react';
import Pagination from 'meticulous-ui/components/Pagination';

const THEMES = ${THEMES_SOURCE};

const ThemePagination = ({ theme }) => {
  const [pageNumber, setPageNumber] = useState(1);
  return <Pagination pageNumber={pageNumber} totalPages={50} setPageNumber={setPageNumber} theme={theme} />;
};

const DifferentColors = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '1.8rem' }}>
    {THEMES.map((theme) => (
      <div key={theme}>
        <p style={{ width: '100%', textAlign: 'center', fontWeight: 600, fontSize: '1.6rem' }}>{theme.toUpperCase()}</p>
        <ThemePagination theme={theme} />
      </div>
    ))}
  </div>
);
        `,
      },
    },
  },
  render: () => {
    const [pages, setPages] = useState({});

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.8rem' }}>
        {THEMES.map((theme) => (
          <div key={theme}>
            <P>{theme}</P>
            <Pagination
              totalPages={50}
              pageNumber={pages[theme] ?? 1}
              setPageNumber={(page) => setPages((prev) => ({ ...prev, [theme]: page }))}
              theme={theme}
            />
          </div>
        ))}
      </div>
    );
  },
};

export const SmallSize = {
  name: 'Small Size',
  parameters: {
    controls: { disable: true },
    actions: { disable: true },
    docs: {
      source: {
        language: 'jsx',
        code: `
import { useState } from 'react';
import Pagination from 'meticulous-ui/components/Pagination';

const SmallSize = () => {
  const [pageNumber, setPageNumber] = useState(1);
  return <Pagination pageNumber={pageNumber} totalPages={10} setPageNumber={setPageNumber} size='small' />;
};
        `,
      },
    },
  },
  render: () => {
    const [pageNumber, setPageNumber] = useState(1);
    const totalPages = 10;

    return (
      <Pagination
        {...{
          pageNumber,
          totalPages,
          setPageNumber,
        }}
        size='small'
      />
    );
  },
};

export const MediumSize = {
  name: 'Medium Size',
  parameters: {
    controls: { disable: true },
    actions: { disable: true },
    docs: {
      source: {
        language: 'jsx',
        code: `
import { useState } from 'react';
import Pagination from 'meticulous-ui/components/Pagination';

const MediumSize = () => {
  const [pageNumber, setPageNumber] = useState(1);
  return <Pagination pageNumber={pageNumber} totalPages={10} setPageNumber={setPageNumber} size='medium' />;
};
        `,
      },
    },
  },
  render: () => {
    const [pageNumber, setPageNumber] = useState(1);
    const totalPages = 10;

    return (
      <Pagination
        {...{
          pageNumber,
          totalPages,
          setPageNumber,
        }}
        size='medium'
      />
    );
  },
};

export const LargeSize = {
  name: 'Large Size',
  parameters: {
    controls: { disable: true },
    actions: { disable: true },
    docs: {
      source: {
        language: 'jsx',
        code: `
import { useState } from 'react';
import Pagination from 'meticulous-ui/components/Pagination';

const LargeSize = () => {
  const [pageNumber, setPageNumber] = useState(1);
  return <Pagination pageNumber={pageNumber} totalPages={10} setPageNumber={setPageNumber} size='large' />;
};
        `,
      },
    },
  },
  render: () => {
    const [pageNumber, setPageNumber] = useState(1);
    const totalPages = 10;

    return (
      <Pagination
        {...{
          pageNumber,
          totalPages,
          setPageNumber,
        }}
        size='large'
      />
    );
  },
};

export const Disabled = {
  name: 'Disabled',
  parameters: {
    controls: { disable: true },
    actions: { disable: true },
    docs: {
      source: {
        language: 'jsx',
        code: `
import { useState } from 'react';
import Pagination from 'meticulous-ui/components/Pagination';

const Disabled = () => {
  const [pageNumber, setPageNumber] = useState(1);
  return <Pagination pageNumber={pageNumber} totalPages={10} setPageNumber={setPageNumber} size='large' isDisabled />;
};
        `,
      },
    },
  },
  render: () => {
    const [pageNumber, setPageNumber] = useState(1);
    const totalPages = 10;

    return (
      <Pagination
        {...{
          pageNumber,
          totalPages,
          setPageNumber,
        }}
        size='large'
        isDisabled
      />
    );
  },
};

const P = styled.p`
  width: 100%;
  text-align: center;
  margin-top: 2.4rem;
  font-weight: 600;
  font-size: 1.6rem;
`;

Default.args = {
  theme: 'blue',
  size: 'medium',
  totalPages: 10,
  pageNumber: 1,
};
