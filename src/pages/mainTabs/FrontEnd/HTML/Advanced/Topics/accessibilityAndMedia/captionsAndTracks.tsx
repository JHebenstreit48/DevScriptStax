import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const CaptionsAndTracks = () => {
  const markdownFilePath = 'FrontEnd/HTML/Advanced/Topics/accessibilityAndMedia/captionsAndTracks';

  return (
    <>
      <PageLayout>
        <PageTitle title="Captions & Tracks" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default CaptionsAndTracks;
