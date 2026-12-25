import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const ImagesBasics = () => {
  const markdownFilePath = 'FrontEnd/HTML/images/basics/foundations/imagesBasics';

  return (
    <>
      <PageLayout>
        <PageTitle title="Images (Basics)" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default ImagesBasics;
