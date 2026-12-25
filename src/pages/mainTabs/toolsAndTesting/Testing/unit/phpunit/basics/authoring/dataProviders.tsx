import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const DataProviders = () => {
  const markdownFilePath = 'toolsAndTesting/Testing/unit/phpunit/basics/authoring/dataProviders';

  return (
    <>
      <PageLayout>
        <PageTitle title="Data Providers" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default DataProviders;
