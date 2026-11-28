import { useMemo } from 'react';
import * as runtime from 'react/jsx-runtime';
import Image from 'next/image';
import Callout from './callout';

const getMDXComponent = (code: string) => {
  const fn = new Function(code);
  return fn({ ...runtime }).default;
};

const components = {
  Image,
  Callout,
};

interface MdxProps {
  code: string;
}

const MDXContent = ({ code }: MdxProps) => {
  const Component = useMemo(() => getMDXComponent(code), [code]);
  // Component is memoized on `code`, so it's stable across renders.
  // eslint-disable-next-line react-hooks/static-components
  return <Component components={components} />;
};

export default MDXContent;

