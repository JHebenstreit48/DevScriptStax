import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const IntrinsicSizeAndAspectRatio = () => {
  const markdownFilePath = 'FrontEnd/HTML/images/basics/foundations/intrinsicSizeAndAspectRatio';

  return (
    <>
      <PageLayout>
        <PageTitle title="Intrinsic Size & Aspect Ratio" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default IntrinsicSizeAndAspectRatio;
