import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const CSVAndJSON = () => {
  const markdownFilePath = 'Languages/Python/Basics/filesAndData/csvAndJSON';

  return (
    <>
      <PageLayout>
        <PageTitle title="CSV/JSON" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default CSVAndJSON;
