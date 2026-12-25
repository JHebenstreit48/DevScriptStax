import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const Notifications = () => {
  const markdownFilePath = 'BackEnd/Frameworks/websockets/advanced/useCases/notifications';

  return (
    <>
      <PageLayout>
        <PageTitle title="Live Notifications & Updates" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default Notifications;
