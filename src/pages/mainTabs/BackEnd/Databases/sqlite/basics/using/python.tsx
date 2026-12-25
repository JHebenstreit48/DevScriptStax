import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const Python = () => {
  const markdownFilePath = 'BackEnd/Databases/sqlite/basics/using/python';

  return (
    <>
      <PageLayout>
        <PageTitle title="Python" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default Python;
