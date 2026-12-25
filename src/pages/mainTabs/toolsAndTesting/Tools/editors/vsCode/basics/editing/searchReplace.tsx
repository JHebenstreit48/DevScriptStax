import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const SearchReplace = () => {
  const markdownFilePath = 'toolsAndTesting/Tools/editors/vsCode/basics/editing/searchReplace';

  return (
    <>
      <PageLayout>
        <PageTitle title="Search & Replace" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default SearchReplace;
