import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const Scaling = () => {
  const markdownFilePath = 'BackEnd/Frameworks/websockets/advanced/security/scaling';

  return (
    <>
      <PageLayout>
        <PageTitle title="Scaling with Load Balancers" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default Scaling;
