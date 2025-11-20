import { useEffect } from 'react';

const useDocumentTitle = (title) => {
  useEffect(() => {
    document.title = `${title} | Book Bazaar`;
  }, [title]);
};

export default useDocumentTitle;

