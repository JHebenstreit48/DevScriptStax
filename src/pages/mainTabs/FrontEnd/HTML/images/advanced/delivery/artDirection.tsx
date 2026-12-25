import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const ArtDirection = () => {
  const markdownFilePath = 'FrontEnd/HTML/images/advanced/delivery/artDirection';

  return (
    <>
      <PageLayout>
        <PageTitle title="Art Direction (<picture> / media)" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default ArtDirection;
