import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const UITour = () => {
  const markdownFilePath = 'toolsAndTesting/Tools/editors/vsCode/basics/fundamentals/uiTour';

  return (
    <>
      <PageLayout>
        <PageTitle title="UI Tour" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default UITour;
