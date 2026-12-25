import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const HowItWorks = () => {
  const markdownFilePath = 'BackEnd/Frameworks/websockets/basics/fundamentals/howItWorks';

  return (
    <>
      <PageLayout>
        <PageTitle title="How WebSockets Work" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default HowItWorks;
