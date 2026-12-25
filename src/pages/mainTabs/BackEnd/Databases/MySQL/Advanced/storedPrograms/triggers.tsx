import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const Triggers = () => {
  const markdownFilePath = 'BackEnd/Databases/MySQL/Advanced/storedPrograms/triggers';

  return (
    <>
      <PageLayout>
        <PageTitle title="Triggers" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default Triggers;
