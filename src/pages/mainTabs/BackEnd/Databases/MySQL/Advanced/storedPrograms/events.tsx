import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const Events = () => {
  const markdownFilePath = 'BackEnd/Databases/MySQL/Advanced/storedPrograms/events';

  return (
    <>
      <PageLayout>
        <PageTitle title="Events" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default Events;
