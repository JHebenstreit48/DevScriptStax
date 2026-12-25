import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const JSON1 = () => {
  const markdownFilePath = 'BackEnd/Databases/sqlite/advanced/extensions/json1';

  return (
    <>
      <PageLayout>
        <PageTitle title="JSON1" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default JSON1;
